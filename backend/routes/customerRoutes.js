import express from "express";
import axios from "axios";
import { config } from "../config/config.js";

const router = express.Router();

// GET /customers
router.get("/", async (req, res) => {
  try {
    console.log("Fetching customers from Pelcro...");
    console.log(config.TOKEN);
    const options = {
      method: "POST",
      url: config.BASE_URL,
      headers: {
        Authorization: config.TOKEN,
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

export default router;
