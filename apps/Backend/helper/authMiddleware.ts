import { authenticateJwt } from "../middleware/auth";

export const authMiddleware = authenticateJwt;
export default authMiddleware;
