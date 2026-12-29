import type { Request, Response, NextFunction } from "express";

export const logger = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.path}`);
  next();
};
