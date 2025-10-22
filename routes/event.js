/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/


const express = require("express");
//create a express router
const router = express.Router();


// import all the controller functions
const {
  getEvents,
  getEvent,
  AddNewEvent,
  updateEvent,
  deleteEvent
} = require("../controllers/event");


// get all events
router.get("/", async (req, res) => {
  try {
    const category = req.query.category;
    const sortBy = req.query.sortBy;
    const sort = req.query.sort;
    const page = req.query.page;
    const limit = req.query.limit;
    const events = await getEvents(category, sortBy, sort, page, limit);
    res.status(200).send(events);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// get one event
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const event = await getEvent(id);
    res.status(200).send(event);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});


// add new event
router.post("/",  async (req, res) => {
  try {
    console.log(req.user);
    const title = req.body.title;
    const organizer = req.body.organizer;
    const date = req.body.date;
    const location = req.body.location;
    const category = req.body.category;
    const description = req.body.description;
    // check error - make sure all the fields are not empty
    if (!title || !organizer || !date || !location) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    const event = await AddNewEvent(title, organizer, date, location, category, description);
    res.status(200).send(event);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// update event
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const title = req.body.title;
    const organizer = req.body.organizer;
    const date = req.body.date;
    const location = req.body.location;
    const category = req.body.category;
    const description = req.body.description;

    // check error - make sure all the fields are not empty
    if (!title || !organizer || !date || !location) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    const event = await updateEvent(id, title, organizer, date, location, category, description);
    res.status(200).send(event);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// delete event
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteEvent(id);
    res.status(200).send({
      message: `Event with the ID of ${id} has been deleted`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

module.exports = router;