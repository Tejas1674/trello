import { WebSocket, WebSocketServer, type RawData } from "ws";
import jwt from "jsonwebtoken";
import { prisma } from "db/client";

const JWT_SECRET = process.env.JWT_SECRET ?? "TRELLO_SECRET";
const WS_PORT = Number(process.env.WS_PORT ?? 8080);

type Payload = {
 id: string;
 email: string;
};

type BoardMember = {
 id: string;
 profile: string;
 socket: WebSocket;
};

class WsManager {
 private static instance: WsManager;

 private wss: WebSocketServer;
 private boards: Record<string, BoardMember[]> = {};
 private joinedRooms = new Map<WebSocket, string>();

 private constructor() {
   this.wss = new WebSocketServer({ port: WS_PORT });
   this.initialize();
 }

 static getInstance(): WsManager {
   if (!WsManager.instance) {
     WsManager.instance = new WsManager();
   }
   return WsManager.instance;
 }

 private initialize() {
   this.wss.on("connection", (socket, req) => {
     const query = req.url?.split("?")[1] ?? "";
     const token = new URLSearchParams(query).get("token");

     if (!token) {
       socket.close();
       return;
     }

     try {
       const payload = jwt.verify(token, JWT_SECRET) as Payload;

       socket.on("message", (data) => {
         void this.handleMessage(data, payload, socket);
       });

       socket.on("close", () => {
         this.handleDisconnect(socket);
       });
     } catch {
       socket.close();
     }
   });
 }

 private async handleMessage(data: RawData, payload: Payload, socket: WebSocket) {
   try {
     let parsedData: any;
     try {
       parsedData = JSON.parse(data.toString());
     } catch {
       return;
     }

     const user = await prisma.user.findUnique({
       where: { id: payload.id },
       select: { id: true, profilePhoto: true },
     });

     if (!user) {
       socket.close();
       return;
     }

     const profile = user.profilePhoto ?? "default-avatar";

     if (parsedData.type === "join") {
       const boardId = typeof parsedData.boardId === "string" ? parsedData.boardId : undefined;
       if (!boardId) {
         return;
       }

       const board = await prisma.board.findFirst({
         where: {
           id: boardId,
           organization: {
             membership: {
               some: {
                 userId: payload.id,
               },
             },
           },
         },
         select: { id: true },
       });

       if (!board) {
         socket.close();
         return;
       }

       const previousBoardId = this.joinedRooms.get(socket);
       if (previousBoardId && previousBoardId !== boardId && this.boards[previousBoardId]) {
         this.boards[previousBoardId] = this.boards[previousBoardId].filter(
           (member) => member.socket !== socket,
         );

         if (this.boards[previousBoardId].length === 0) {
           delete this.boards[previousBoardId];
         }
       }

       this.joinedRooms.set(socket, boardId);

       if (!this.boards[boardId]) {
         this.boards[boardId] = [];
       }

       const newMember: BoardMember = {
         id: payload.id,
         profile,
         socket,
       };

       this.boards[boardId].forEach(({ socket: memberSocket }) => {
         memberSocket.send(
           JSON.stringify({
             type: "join",
             userId: payload.id,
             profile,
           }),
         );
       });

       this.boards[boardId].push(newMember);

       socket.send(
         JSON.stringify({
           type: "initial_state",
           users: this.boards[boardId]
             .filter((member) => member.id !== payload.id)
             .map((member) => ({ id: member.id, profile: member.profile })),
         }),
       );

       return;
     }

     const boardId = this.joinedRooms.get(socket);
     if (!boardId) {
       return;
     }

     if (parsedData.type === "add_issue") {
       const { title, description, sectionId } = parsedData;
       if (!title || !sectionId) {
         return;
       }

       const section = await prisma.section.findFirst({
         where: {
           id: sectionId,
           boardId,
         },
         select: { id: true, boardId: true },
       });

       if (!section) {
         return;
       }

       const issue = await prisma.issue.create({
         data: {
           title: String(title),
           description: String(description ?? ""),
           boardId: section.boardId,
           sectionId: section.id,
         },
       });

       this.broadcast(boardId, {
         type: "issue_added",
         issue: {
           id: issue.id,
           title: issue.title,
           description: issue.description,
           sectionId: issue.sectionId,
           boardId: issue.boardId,
         },
       });
       return;
     }

     if (parsedData.type === "delete_issue") {
       const issueId = typeof parsedData.issueId === "string" ? parsedData.issueId : undefined;
       if (!issueId) {
         return;
       }

       const issue = await prisma.issue.findFirst({
         where: {
           id: issueId,
           boardId,
         },
         select: { id: true },
       });

       if (!issue) {
         return;
       }

       await prisma.issue.delete({
         where: { id: issueId },
       });

       this.broadcast(boardId, {
         type: "issue_deleted",
         issueId,
       });
       return;
     }

     if (parsedData.type === "update_issue") {
       const issueId = typeof parsedData.issueId === "string" ? parsedData.issueId : undefined;
       if (!issueId) {
         return;
       }

       const issue = await prisma.issue.findFirst({
         where: {
           id: issueId,
           boardId,
         },
         select: { id: true, title: true, description: true, sectionId: true },
       });

       if (!issue) {
         return;
       }

       const updatedIssue = await prisma.issue.update({
         where: { id: issueId },
         data: {
           title: parsedData.title ? String(parsedData.title) : issue.title,
           description: parsedData.description !== undefined ? String(parsedData.description) : issue.description,
           sectionId: parsedData.sectionId ? String(parsedData.sectionId) : issue.sectionId,
         },
       });

       this.broadcast(boardId, {
         type: "issue_updated",
         issue: {
           id: updatedIssue.id,
           title: updatedIssue.title,
           description: updatedIssue.description,
           sectionId: updatedIssue.sectionId,
           boardId: updatedIssue.boardId,
         },
       });
       return;
     }

     if (parsedData.type === "issue_moved") {
       const issueId = typeof parsedData.issueId === "string" ? parsedData.issueId : undefined;
       const sectionId = typeof parsedData.sectionId === "string" ? parsedData.sectionId : undefined;

       if (!issueId || !sectionId) {
         return;
       }

       const issue = await prisma.issue.findFirst({
         where: {
           id: issueId,
           boardId,
         },
         select: { id: true, sectionId: true },
       });

       if (!issue) {
         return;
       }

       const targetSection = await prisma.section.findFirst({
         where: {
           id: sectionId,
           boardId,
         },
         select: { id: true },
       });

       if (!targetSection) {
         return;
       }

       await prisma.issue.update({
         where: { id: issueId },
         data: { sectionId },
       });

       this.broadcast(boardId, {
         type: "issue_moved",
         issueId,
         sectionId,
         movedBy: payload.id,
       });
     }
   } catch (error) {
     console.error("Failed to handle websocket message:", error);
   }
 }

 private broadcast(boardId: string, payload: Record<string, unknown>) {
   const members = this.boards[boardId] ?? [];
   for (const member of members) {
     member.socket.send(JSON.stringify(payload));
   }
 }

 private handleDisconnect(socket: WebSocket) {
   const boardId = this.joinedRooms.get(socket);
   if (!boardId) {
     return;
   }

   if (!this.boards[boardId]) {
     this.joinedRooms.delete(socket);
     return;
   }

   this.boards[boardId] = this.boards[boardId].filter((member) => member.socket !== socket);

   if (this.boards[boardId].length === 0) {
     delete this.boards[boardId];
   }

   this.joinedRooms.delete(socket);
 }
}

WsManager.getInstance();
