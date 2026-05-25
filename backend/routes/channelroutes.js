const express = require("express");
const router = express.Router();

const {
  getChannels,
  createChannel,
} = require("../controllers/channelController");

router.get("/", getChannels);
router.post("/", createChannel);

module.exports = router;