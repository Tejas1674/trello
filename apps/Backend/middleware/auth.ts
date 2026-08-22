import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";

const JWT_SECRET: string = process.env.JWT_SECRET || "TRELLO_SECRET";

declare global {
 namespace Express {
   interface Request {
     id?: string;
     userId?: number | string;
     email?: string;
   }
 }
}

export interface AuthRequest extends Request {
 userId?: number | string;
 email?: string;
 id?: string;
}

export function generateJwtToken(payload: Record<string, unknown>) {
 return jwt.sign(payload, JWT_SECRET, {
   expiresIn: "1h",
 });
}

export function authenticateJwt(
 req: AuthRequest,
 res: Response,
 next: NextFunction,
) {
 const authHeader = req.headers["authorization"];
 const headerValue = Array.isArray(authHeader) ? authHeader[0] : authHeader;
 const token = typeof headerValue === "string"
   ? headerValue.match(/^Bearer\s+(.+)$/i)?.[1]?.trim() ?? null
   : null;

 if (!token) {
   return res.status(401).json({ error: "Missing or invalid Authorization header" });
 }

 try {
   const payload = jwt.verify(token, JWT_SECRET);

   if (typeof payload !== "object" || payload === null || !("userId" in payload)) {
     return res.status(401).json({ error: "Invalid token payload" });
   }

   const userId = payload.userId;
   req.id = typeof userId === "string" ? userId : String(userId);
   req.userId = userId;
   req.email = typeof payload.email === "string" ? payload.email : undefined;
   return next();
 } catch (error) {
   return res.status(401).json({ error: "Invalid or expired token" });
 }
}

export const authMiddleware = authenticateJwt;
