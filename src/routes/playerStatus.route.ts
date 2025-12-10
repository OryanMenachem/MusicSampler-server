import express from "express";
import {
  saveProject,
  getProjectByname,
} from "../services/playerStatus.service.js";

const playerStatusRoute = express.Router();

playerStatusRoute.post("/save", saveProject);

playerStatusRoute.get("/:projectName", getProjectByname);

export default playerStatusRoute;
