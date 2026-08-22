import {prisma} from "db/client";

export async function hasRole(userId: string, OrgId: string, role: string): Promise<boolean> {

    const memberRole = await prisma.membership.findFirst({
        where: {
            userId: userId,
            orgId: OrgId,
        },
        select: {
            role: true,
        },
    });

    return memberRole?.role === role;
}