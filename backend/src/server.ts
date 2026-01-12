import express from "express";
import cors from "cors";
import { Request, Response } from "express";
const app = express();

app.use(cors());
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});
app.listen(5000, () => {
  console.log("port running at http://localhost:5000");
});
