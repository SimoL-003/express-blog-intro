import express from "express";
import { posts } from "./data/posts.js";

const app = express();
const port = 3000;

app.listen(port);
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Server del mio blog");
});

app.get("/bacheca", (req, res) => {
  const responseData = {
    info: {
      message:
        posts.length === 0 ? "Nessun risultato corrispondente" : "Success",
      total: posts.length,
      count: posts.length,
    },
    results: posts,
  };

  res.send(responseData);
});
