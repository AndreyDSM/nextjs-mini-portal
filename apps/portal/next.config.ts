const path = require("path");
const dotenv = require("dotenv");

const rootEnv = path.resolve(__dirname, "../../.env");

console.log("🔎 Carregando .env de:", rootEnv);

dotenv.config({ path: rootEnv });

module.exports = {
  reactStrictMode: true,
};
