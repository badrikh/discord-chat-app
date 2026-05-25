const Channel = require("../models/Channel");

exports.getChannels = async (req, res) => {
  try {
    const channels = await Channel.find();

    res.json(channels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createChannel = async (req, res) => {
  try {
    const { name } = req.body;

    const channel = await Channel.create({ name });

    res.status(201).json(channel);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};