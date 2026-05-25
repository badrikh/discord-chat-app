const Message = require("../models/Message");

exports.getMessages = async (req, res) => {
  try {
    const { channelId } = req.params;

    const messages = await Message.find({ channelId }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createMessage = async (req, res) => {
  try {
    const { channelId, username, text } = req.body;

    const message = await Message.create({
      channelId,
      username,
      text,
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};