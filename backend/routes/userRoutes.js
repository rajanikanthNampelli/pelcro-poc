import express from "express";
import axios from "axios";
import { config } from "../config/config.js";

const router = express.Router();

// POST /user
router.get("/", async (req, res) => {
  try {
    console.log("Fetching user from Pelcro...");
    const options = {
      method: "POST",
      url: "https://www.pelcro.com/api/v1/sdk/auth/login?site_id=5554",
      headers: {
        Accept: "application/json",
        "content-type": "application/json",
      },
      data: { password: "R@jani8008", email: "rajanikanth.n@tavant.com" },
    };
    const result = await axios.request(options);
    console.log(result.data);
    res.json(result.data);
  } catch (error) {
    console.error("Error fetching user:", error.message);
    res.status(500).json({ error: error.message });
  }
});

router.get("/register", async (req, res) => {
  try {
    const options = {
      method: "POST",
      url: "https://www.pelcro.com/api/v1/sdk/auth/register?site_id=5554",
      headers: {
        Accept: "application/json",
        "content-type": "application/json",
      },
      data: {
        language: "en",
        email: "rajaTest2@gmail.com",
        password: "R@jani1111",
        display_name: "Rajani",
      },
    };

    const result = await axios.request(options);
    console.log(result.data);
    res.json(result.data);
  } catch (error) {
    console.error("Error Creating user:", error.message);
    res.status(500).json({ error: error.message });
  }
});

export default router;
