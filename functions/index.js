const functions = require("firebase-functions");
const express = require("express");

const app = express();

// Test route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

app.get("/hello", (req, res) => {
  res.send("Hello from Firebase 🚀");
});

exports.api = functions.https.onRequest(app);