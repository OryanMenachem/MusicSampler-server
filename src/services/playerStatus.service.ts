import { Response } from "../types/type.js";
import { writeJSON, readJSON } from "../dal/dal.js";
import { Request, Response as ResponseExpress } from "express";

const DB_PATH =
  process.env.DB_PATH ||
  "C:/Users/om316/OneDrive/Desktop/MusicSamplr/server/src/db/playerProjects.db.json";

export function saveProject(req: Request, res: ResponseExpress) {
  writeJSON(DB_PATH, req.body);
  const response: Response = {
    error: false,
    message: "The project was saved successfully",
  };
  res.status(200).json(response);
}

export function getProjectByname(req: Request, res: ResponseExpress) {
  const projectName = req.params.projectName;
  try {
    const data = readJSON(DB_PATH, projectName);
    res.status(200).json(data);
  } catch (error) {
    const response: Response = { error: true, message: error as string };
    res.status(404).json(response);
  }
}
