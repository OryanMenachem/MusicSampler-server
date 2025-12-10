import fs from "fs";
import type { ProjectStatus, ProjectName, Notes } from "../types/type";

export function readJSON(path: string, projectName?: ProjectName): Notes {
  try {
    const fileContent = fs.readFileSync(path, "utf8");
    const jsonData = JSON.parse(fileContent);
    if (projectName) {
      if (!Object.hasOwn(jsonData, projectName)) {
        throw new Error("Project does not exist");
      }
      return jsonData[projectName];
    }
    return jsonData;
  } catch (error) {
    throw new Error(`Failed to read JSON from ${path}: ${error}`);
  }
}

export function writeJSON(path: string, newProjectData: ProjectStatus): void {
  try {
    const fileContent = readJSON(path);
    const key = Object.keys(newProjectData)[0];
    if (Object.hasOwn(fileContent, key)) {
      throw Error(`Project ${key} already exists`);
    }
    const mergedData = { ...fileContent, ...newProjectData };
    fs.writeFileSync(path, JSON.stringify(mergedData, null, 2), "utf8");
  } catch (error) {
    throw new Error(`Failed to write JSON to ${path}: ${error}`);
  }
}
