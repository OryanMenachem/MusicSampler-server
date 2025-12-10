export type ColumnIndex = number;
export type NoteName = "DO" | "RE" | "MI" | "FA" | "SOL" | "LA" | "TI";
export type Notes = Record<ColumnIndex, NoteName[]>;
export type ProjectName = string;
export type ProjectStatus = Record<ProjectName, Notes>;

export interface Response {
  content?: any;
  message?: string;
  error: boolean;
}
