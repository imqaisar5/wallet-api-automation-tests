const axios = require("axios");

const apiClient = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer dummy-token-for-testing"
  },
  validateStatus: () => true // IMPORTANT: lets tests handle 400/404 manually
});

module.exports = apiClient;
