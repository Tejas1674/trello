import express from "express";
import bcrypt from "bcrypt";
import { z } from "zod";
import { prisma } from "db/client";
import { authenticateJwt, generateJwtToken, AuthRequest } from "../middleware/auth";

const router = express.Router();

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

router.post("/signup", async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.format() });
  }
  const { email, password } = parsed.data;

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return res.status(400).json({ error: "Email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
    },
  });

  res.status(201).json({ id: user.id, email: user.email });
});

router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.format() });
  }

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = generateJwtToken({ userId: user.id, email: user.email });
  res.json({ token });
});

router.get("/me", authenticateJwt, async (req: AuthRequest, res) => {
  try {
    const userId = req.userId?.toString();
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, profilePhoto: true, description: true },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
});
router.get("/:userId", authenticateJwt, async (req: AuthRequest, res) => {
  try {
    const userId = req.params.userId.toString();
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, profilePhoto: true, description: true },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
});

export default router;
