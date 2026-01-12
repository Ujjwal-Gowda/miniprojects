import { Request, Response } from "express";
import path from "path";
import { spawn } from "child_process";
import fs from "fs";
const binaryPath = path.resolve("bin/base64");
export function encodeBase64(req: Request, res: Response) {
  if (!req.file) {
    return res.status(400).json({ error: "No image uploaded" });
  }

  const filePath = req.file.path;

  const cpp = spawn(binaryPath, [filePath]);

  let output = "";
  let error = "";

  cpp.stdout.on("data", (data) => {
    output += data.toString();
  });

  cpp.stderr.on("data", (data) => {
    error += data.toString();
  });

  cpp.on("close", (code) => {
    fs.unlinkSync(filePath);

    if (code !== 0 || error) {
      return res.status(500).json({ error });
    }

    res.json({
      base64: `data:image/jpeg;base64,${output.trim()}`,
    });
  });
}
