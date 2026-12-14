import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const SECRET =
  process.env.JWT_SECRET!;

export interface AuthRequest
  extends Request {
  userId?: string;
}

export function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const authorization =
    req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({
      error: "Unauthorized",
    });
  }

  const token =
    authorization.replace(
      "Bearer ",
      ""
    );

  try {
    const payload =
      jwt.verify(
        token,
        SECRET
      ) as {
        userId: string;
      };

    req.userId =
      payload.userId;

    next();
  } catch {
    return res.status(401).json({
      error: "Unauthorized",
    });
  }
}