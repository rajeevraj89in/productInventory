// Central error handling middleware
import express from "express";

const errorHandlingMiddleware = (
  err: Error,
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void => {
  console.error(err.stack);
  res
    .status(500)
    .json({ message: "Internal Server Error", error: err.message });
};

export default errorHandlingMiddleware;
