// Logging middleware for the application

import express from "express";

const loggingMiddleware = (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): void => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
};

export default loggingMiddleware;
