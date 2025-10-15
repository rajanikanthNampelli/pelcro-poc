import dotenv from "dotenv";
dotenv.config();

export const config = {
  SITE_ID: 5554,
  BASE_URL: "https://www.pelcro.com/api/v1/sdk/customer?site_id=5554",
  TOKEN: process.env.PELCRO_BEARER_TOKEN,
};
