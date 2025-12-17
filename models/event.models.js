const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    hostedBy: {
      type: String,
      required: true,
    },
    eventType: {
      type: String,
      enum: ["online", "offline"],
      required: true,
    },
    startDateTime: {
      type: Date,
      required: true,
    },
    endDateTime: {
      type: Date,
      required: true,
    },
    location: {
      type: String,
    },
    meetingLink: {
      type: String,
    },
    price: {
      type: Number,
      default: 0,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    speakers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "EventSpeaker",
      },
    ],
    tags: [
      {
        type: String,
        required: true,
      },
    ],
    ageRestrictions: {
      type: Number,
      required: true,
    },
    dressCode: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Event = mongoose.model("Event", eventSchema);

module.exports = Event;
