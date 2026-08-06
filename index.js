const express = require("express");
const welcomeAgent = require("./agents/welcome-agent");

const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

// app_53ab285e72ddc698c3d86ba0
// 1c23ed4c04ff0c2c4c830759f7bcdc2a16bea50d2b783deeeb1458a603305fb8

app.post("/api/ask-ai", async (req, res) => {
  const result = await welcomeAgent(req.body);
  res.json(result);
});

const server = app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop the other process or set PORT to a free port.`);
  } else {
    console.error(err);
  }
  process.exit(1);
});
