
const express = require("express");
const {rateLimit} = require("express-rate-limit");

const {
  sendContactEnquiry,
} = require("../controllers/contactcontroller");

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    success: false,
    message: "Too many enquiries. Please try again later.",
  },
});

router.post("/", contactLimiter, sendContactEnquiry);

module.exports = router;
