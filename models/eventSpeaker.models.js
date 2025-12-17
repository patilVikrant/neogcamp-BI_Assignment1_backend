const mongoose = require("mongoose");

const eventSpeakerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  designation: {
    type: String,
    required: true,
  },
  avatarUrl: {
    type: String,
    required: true,
  },
});

const EventSpeaker = mongoose.model("EventSpeaker", eventSpeakerSchema);

module.exports = EventSpeaker;
