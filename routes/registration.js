/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/

const express = require("express");
//create a express router
const router = express.Router();


// import all the controller functions
const {
  getRegistrationsByEvent,
  createRegistration
} = require("../controllers/registration");


// get all registrations by event
router.get("/", async (req, res) => {
  try {
    const event = req.query.event
    const registrations = await getRegistrationsByEvent(event);
    if (event === undefined || event === null ){
        res.status(400).send({ error: "event not found" });
        console.log(event)
    }
    else{
        res.status(200).send(registrations);
    }
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error or invalid event" });
  }
});

// register
router.post("/",  async (req, res) => {
  try {
    console.log(req.user);
    const event = req.body.event;
    const name = req.body.name;
    const email = req.body.email;
    const phone = req.body.phone;
    const registrationDate = req.body.registrationDate;
    // check error - make sure all the fields are not empty
    if (!event ||!name ||!email ||!phone) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    const register = await createRegistration(event, name, email, phone, registrationDate);
    res.status(200).send(register);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});


module.exports = router;