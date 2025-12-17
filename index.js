const express = require("express");
const app = express();
const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

app.use(express.json());

const { initializeDatabase } = require("./db/db.connect");
const Event = require("./models/event.models");
const EventSpeaker = require("./models/eventSpeaker.models");
initializeDatabase();

async function addEventSpeaker(speaker) {
  try {
    const newSpeaker = new EventSpeaker(speaker);
    const saveSpeaker = await newSpeaker.save();
    return saveSpeaker;
  } catch (error) {
    console.log(error);
  }
}

app.post("/eventSpeaker", async (req, res) => {
  try {
    const newSpeaker = await addEventSpeaker(req.body);
    res
      .status(201)
      .json({ message: "Speaker added successfully", speaker: newSpeaker });
  } catch (error) {
    res.status(500).json({ error: "Failed to add speaker" });
  }
});

async function createEvent(event) {
  try {
    const newEvent = new Event(event);
    const saveEvent = await newEvent.save();
    return saveEvent;
  } catch (error) {
    console.log(error);
  }
}

app.post("/events", async (req, res) => {
  try {
    const newEvent = await createEvent(req.body);
    res
      .status(201)
      .json({ message: "Event added successfully", event: newEvent });
  } catch (error) {
    res.status(500).json({ error: "Failed to add event" });
  }
});

async function getAllEvents() {
  try {
    const events = await Event.find().populate("speakers");
    return events;
  } catch (error) {
    console.log(error);
  }
}

app.get("/events", async (req, res) => {
  try {
    const events = await getAllEvents();
    if (events.length != 0) {
      res.json(events);
    } else {
      res.status(404).json({ error: "Events not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch the events" });
  }
});

async function getEventById(id) {
  try {
    const event = await Event.findById(id).populate("speakers");
    return event;
  } catch (error) {
    console.log(error);
  }
}

app.get("/events/:eventId", async (req, res) => {
  try {
    const event = await getEventById(req.params.eventId);
    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ error: "Event not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch the event" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
