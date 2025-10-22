/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/

const Event = require("../models/event");


const getEvents = async (category, sortBy = "date", sort = "asc",  page = 1, limit = 10) => {
  // Create a filter object for category
  let filter = {};

  if (category) {
    filter.category = category;
  }

  // Set the sort criteria based on `sortBy`
  let sortByCriteria = {}

  if (sort === "asc" && sortBy === "date" ) {
    sortByCriteria = { date: 1 }; 
  } else if (sort === "desc" && sortBy === "date") {
    sortByCriteria = { date: -1 }; 
  } else if (sort === "asc" && sortBy === "title") {
    sortByCriteria = { title: 1 }; 
  } else if (sort === "desc" && sortBy === "title") {
    sortByCriteria = { title: -1 }; 
  }

  // Fetch the events with dynamic sorting and pagination
  const events = await Event.find(filter)
    .populate("organizer")
    .sort(sortByCriteria) // Apply dynamic sorting
    .limit(limit)
    .skip((page - 1) * limit)
  return events;
};

const getEvent = async (id) => {
  return await Event.findById(id);
};


const AddNewEvent = async (title, organizer, date, location, category, description) => {

  // create new event
  const newEvent = new Event({
    title,
    organizer,
    date,
    location,
    category,
    description
  });
  // save into mongodb
  await newEvent.save();
  return newEvent;
};


const updateEvent = async (id, title, organizer, date, location, category, description) => {
  const updatedEvent = await Event.findByIdAndUpdate(
    id,
    {
        title,
        organizer,
        date,
        location,
        category,
        description
    },
    {
      new: true,
    }
  );
  return updatedEvent;
};

const deleteEvent = async (id) => {
  return await Event.findByIdAndDelete(id);
};

module.exports = {
  getEvents,
  getEvent,
  AddNewEvent,
  updateEvent,
  deleteEvent,
};