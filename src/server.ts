import express, { Request, Response } from "express";
import config from "./config";

export const createServer = () => {
  const app = express();
  app
    .disable("x-powered-by")
    .use(express.urlencoded({ extended: true }))
    .use(express.json());

  app.get("/health", (req: Request, res: Response) => {
    res.json({ ok: true, environment: config.env });
  });
  return app;
};
