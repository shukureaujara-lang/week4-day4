import type { Request, Response, NextFunction } from "express";
import { NotFoundError } from "../errors/NotFoundError";

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(err);

  if (err instanceof NotFoundError) {
    res.status(404).json({
      error: { message: err.message }
    });
    return;
  }

  res.status(500).json({
    error: { message: "Internal server error" }
  });
};
