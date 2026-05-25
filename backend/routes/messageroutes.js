const express = require("express");
const router = express.Router();

const {
  getMessages,
  createMessage,
} = require("../controllers/messageController");

router.get("/:channelId", getMessages);
router.post("/", createMessage);

module.exports = router;