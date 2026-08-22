import express, { type Response, type Request } from "express";
import { MembershipSchema } from "../zod";
import { prisma } from "db/client";

import { authMiddleware } from "../helper/authMiddleware";
import { hasRole } from "../helper/hasRole";

const router = express.Router();

const getParamString = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] ?? "" : value ?? "";

router.post(
  "/api/v1/invite",
  authMiddleware,
  async (req: Request, res: Response) => {
    const { success, data } = MembershipSchema.safeParse(req.body);
    if (!success) {
      return res.status(400).json({
        success: false,
        error: "INVALID_DATA",
      });
    }

    const adminId = req.id;
    if (!adminId) {
      return res.status(401).json({
        success: false,
        error: "UNAUTHORIZED",
      });
    }

    if (!(await hasRole(adminId, data.orgId, "admin"))) {
      return res.status(403).json({
        success: false,
        error: "UNAUTHORIZED",
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "USER_NOT_FOUND",
      });
    }

    const invitation = await prisma.invitation.findFirst({
      where: {
        email: data.email,
        orgId: data.orgId,
        status: "PENDING",
      },
    });

    if (invitation) {
      return res.status(400).json({
        success: false,
        error: "INVITATION_ALREADY_SENT",
      });
    }

    await prisma.invitation.create({
      data: {
        email: data.email,
        orgId: data.orgId,
        invitedBy: adminId,
        role: "member",
      },
    });

    return res.status(200).json({
      success: true,
      msg: "INVITATION_SENT",
    });
  },
);

router.post(
  "/api/v1/accept/:inviteId",
  authMiddleware,
  async (req: Request, res: Response) => {
    const userId = req.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        error: "UNAUTHORIZED",
      });
    }

    const inviteId = getParamString(req.params.inviteId);
    if (!inviteId) {
      return res.status(400).json({
        success: false,
        error: "PLEASE_PROVIDE_INVITE_ID",
      });
    }

    const invite = await prisma.invitation.findUnique({
      where: {
        id: inviteId,
      },
    });
    if (!invite) {
      return res.status(404).json({
        success: false,
        error: "INVITATION_NOT_FOUND",
      });
    }

    if (invite.status !== "PENDING") {
      return res.status(400).json({
        success: false,
        error: "INVITATION_ACCEPTED_OR_DECLINED",
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (user?.email !== invite.email) {
      return res.status(403).json({
        success: false,
        error: "INVITATION_NOT_FOUND",
      });
    }

    const existingMembership = await prisma.membership.findFirst({
      where: {
        userId,
        orgId: invite.orgId,
      },
    });
    if (existingMembership) {
      return res.status(400).json({
        success: false,
        error: "ALREADY_ADDED",
      });
    }
    await prisma.membership.create({
      data: {
        userId: userId,
        orgId: invite.orgId,
        role: invite.role,
      },
    });
    await prisma.invitation.update({
      where: {
        id: invite.id,
      },
      data: {
        status: "ACCEPTED",
      },
    });

    return res.status(200).json({
      success: true,
      msg: "INVITATION_ACCEPTED.",
    });
  },
);

router.delete(
  "/api/v1/membership/:userId/:orgId",
  authMiddleware,
  async (req: Request, res: Response) => {
    const adminId = req.id;
    if (!adminId) {
      return res.status(401).json({
        success: false,
        error: "UNAUTHORIZED",
      });
    }

    const userId = getParamString(req.params.userId);
    const orgId = getParamString(req.params.orgId);
    if (!userId || !orgId) {
      return res.status(400).json({
        success: false,
        error: "PLEASE_PROVIDE_USER_AND_ORG_ID",
      });
    }

    if (!(await hasRole(adminId, orgId, "admin"))) {
      return res.status(403).json({
        success: false,
        error: "UNAUTHORIZED",
      });
    }

    await prisma.membership.delete({
      where: {
        userId_orgId: {
          userId: userId,
          orgId: orgId,
        },
      },
    });

    return res.status(200).json({
      success: true,
      msg: "USER_SUCCESSFULLY_DELETED",
    });
  },
);

export default router;