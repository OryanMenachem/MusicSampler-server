import express from "express";
import playerStatusRoute from "./routes/playerStatus.route.js";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use("/player-status", playerStatusRoute);
app.use(express.static("public"));

app.listen(process.env.PORT || 3000, () => {
  console.log("Server listening on port " + process.env.PORT || 3000);
});
