/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/

const express = require("express");
//create a express router
const router = express.Router();


// import all the controller functions
const {
  getOrganizers,
  getOrganizer,
  AddNewOrganizer,
  updateOrganizer,
  deleteOrganizer
} = require("../controllers/organizer");


// get all organizers
router.get("/", async (req, res) => {
  try {
    const organizers = await getOrganizers();
    res.status(200).send(organizers);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// get one organizer
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const organizer = await getOrganizer(id);
    res.status(200).send(organizer);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});


// add new organizer
router.post("/",  async (req, res) => {
  try {
    console.log(req.user);
    const name = req.body.name;
    const bio = req.body.bio;
    const contact = req.body.contact;
    // check error - make sure all the fields are not empty
    if (!name) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    const organizer = await AddNewOrganizer(name, bio, contact);
    res.status(200).send(organizer);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// update organizer
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const name = req.body.name;
    const bio = req.body.bio;
    const contact = req.body.contact;

    // check error - make sure all the fields are not empty
    if (!name) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    const organizer = await updateOrganizer(id, name, bio, contact);
    res.status(200).send(organizer);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// delete organizer
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteOrganizer(id);
    res.status(200).send({
      message: `Organizer with the ID of ${id} has been deleted`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

module.exports = router;