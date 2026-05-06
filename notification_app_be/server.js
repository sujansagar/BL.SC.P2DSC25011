const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());

const PORT = 5000;

const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzdWphbi5zYWdhcjAyMDdAZ21haWwuY29tIiwiZXhwIjoxNzc4MDU3ODgxLCJpYXQiOjE3NzgwNTY5ODEsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJiMjU2OWQzYS01NzgzLTRlZTAtYjBjZC1lNjE4M2Q2ODYxYmIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJnYWp1bGEgc3VqYW4gc2FnYXIiLCJzdWIiOiJhMGE3OWU0YS1lNGRlLTQ0NWMtOTQ3Zi1jNmFiMmQwNTcxMDUifSwiZW1haWwiOiJzdWphbi5zYWdhcjAyMDdAZ21haWwuY29tIiwibmFtZSI6ImdhanVsYSBzdWphbiBzYWdhciIsInJvbGxObyI6ImJsLnNjLnAyZHNjMjUwMTEiLCJhY2Nlc3NDb2RlIjoiUFRCTW1RIiwiY2xpZW50SUQiOiJhMGE3OWU0YS1lNGRlLTQ0NWMtOTQ3Zi1jNmFiMmQwNTcxMDUiLCJjbGllbnRTZWNyZXQiOiJyUEdQU1pqcUhjdU5qa2RHIn0.3061tJkePgIAXCc_p3GZytFUBJEqj9DKVx9uoEFnpao";

app.get(
  "/notifications",
  async (req, res) => {

  try {

    const response =
      await axios.get(
        "http://20.207.122.201/evaluation-service/notifications",
        {
          headers: {
            Authorization:
              `Bearer ${TOKEN}`
          }
        }
      );

    res.json(response.data);

  } catch (error) {

    console.error(error.message);

    res.status(500).json({
      error:
        "Failed to fetch notifications"
    });

  }

});

app.post(
  "/logs",
  express.json(),
  async (req, res) => {

  try {

    const response =
      await axios.post(
        "http://20.207.122.201/evaluation-service/logs",
        req.body,
        {
          headers: {
            Authorization:
              `Bearer ${TOKEN}`
          }
        }
      );

    res.json(response.data);

  } catch (error) {

    console.error(error.message);

    res.status(500).json({
      error:
        "Failed to create log"
    });

  }

});

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});