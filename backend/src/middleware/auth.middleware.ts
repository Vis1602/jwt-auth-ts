import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.sendStatus(401);
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, env.ACCESS_TOKEN_SECRET) as JwtPayload;

    (req as any).user = decoded;

    next();
  } catch (error) {
    return res.sendStatus(403);
  }
};
