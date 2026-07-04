const express = require("express");
const path = require("path");
const app = require("./app.js");   

const PORT = process.env.PORT || 3001;

const frontendPath = path.resolve(__dirname, "../../frontend/dist");

app.use(express.static(frontendPath));

app.use((req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});
