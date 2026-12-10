const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// load the data from the json file
const data = JSON.parse(fs.readFileSync("data.json"));

// driver info
app.get("/api/driver", function (req, res) {
  res.json(data.driver);
});

// all the seasons
app.get("/api/seasons", function (req, res) {
  res.json(data.seasons);
});

// one season (example: /api/seasons/2023)
app.get("/api/seasons/:year", function (req, res) {
  const year = Number(req.params.year);
  let season = null;

  for (let i = 0; i < data.seasons.length; i++) {
    if (data.seasons[i].year === year) {
      season = data.seasons[i];
    }
  }

  if (season === null) {
    res.status(404).json({ error: "Season not found" });
  } else {
    res.json(season);
  }
});

// records
app.get("/api/records", function (req, res) {
  res.json(data.records);
});

// quiz questions
app.get("/api/quiz", function (req, res) {
  res.json(data.quiz);
});

// get the messages of the fan wall
app.get("/api/messages", function (req, res) {
  const messages = JSON.parse(fs.readFileSync("messages.json"));
  res.json(messages);
});

// add a message to the fan wall
app.post("/api/messages", function (req, res) {
  const name = req.body.name;
  const text = req.body.text;

  if (!name || !text) {
    res.status(400).json({ error: "Name and message are required" });
    return;
  }

  const messages = JSON.parse(fs.readFileSync("messages.json"));
  const newMessage = {
    name: name,
    text: text,
    date: new Date().toLocaleDateString("en-US")
  };

  // add at the beginning so the newest message is first
  messages.unshift(newMessage);
  fs.writeFileSync("messages.json", JSON.stringify(messages, null, 2));

  res.json(newMessage);
});

app.listen(PORT, function () {
  console.log("Server started on http://localhost:" + PORT);
});
