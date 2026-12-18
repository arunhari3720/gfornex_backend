const express = require("express");
const { chatWithAI } = require("../../controllers/aicontroller/aicontroller");

const router = express.Router();

router.post("/chat", chatWithAI);

module.exports = router;