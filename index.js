const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("3D Model Server Is Running Fine");
});

app.listen(port, () => {
  console.log("3D Model Server Is Running On Port", port);
});
