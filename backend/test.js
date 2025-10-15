import express from "express";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.get("/customers", async (req, res) => {
  try {
    console.log("Fetching customers from Pelcro...");
    const options = {
      method: "POST",
      url: "https://www.pelcro.com/api/v1/sdk/customer?site_id=5554",
      headers: {
        Authorization:
          "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3d3dy5wZWxjcm8uY29tL2FwaS92MS9zZGsvYXV0aC9sb2dpbiIsImlhdCI6MTc2MDQyMDA2MSwiZXhwIjoxNzY1NjA0MDYxLCJuYmYiOjE3NjA0MjAwNjEsImp0aSI6IlN1TVNqSGpxWUp0MlAyVnEiLCJzdWIiOiI5NDk2ODkzIiwicHJ2IjoiMjNiZDVjODk0OWY2MDBhZGIzOWU3MDFjNDAwODcyZGI3YTU5NzZmNyJ9.35t_B-Ih187ES8rcAtep9P2rZ4B_3j3a30W9gVphmUg",
        Accept: "application/json",
      },
    };
    axios
      .request(options)
      .then((result) => {
        console.log(result.data);
        res.json(result.data);
      })
      .catch((err) => console.error(err));
  } catch (error) {
    console.log("Error fetching customers:", error);
    res.status(500).json({ error: error.message });
  }
});
app.get("/user", async (req, res) => {
  try {
    const options = {
      method: "POST",
      url: "https://www.pelcro.com/api/v1/sdk/auth/login?site_id=5554",
      headers: {
        Accept: "application/json",
        "content-type": "application/json",
      },
      data: { password: "R@jani8008", email: "rajanikanth.n@tavant.com" },
    };
    axios
      .request(options)
      .then((result) => {
        console.log(result.data);
        res.json(result.data);
      })
      .catch((err) => console.error(err));
  } catch (error) {
    console.log("Error fetching customers:", error);
    res.status(500).json({ error: error.message });
  }
});
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
