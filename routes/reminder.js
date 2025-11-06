const express = require ('express');
const router = express.Router();

const {Reminder} = require ("../models");

router.post("/new", async (req, res) => {
    try {
        const reminder = req.body;
        await Reminder.create(reminder);
        res.status(200).send({
            message: "Successfully created",
        });
    } catch (error) {
        res.status(500).send ({
            message: "An error occured during adding new category",
            error,
        });
    }
});
router.get("/", async (req, res) => {
    try {
    const listOfReminder =  await Reminder.findAll();
    res.status(200).json(listOfReminder);
   } catch (error) {
    res.status(500).send({
        message: "An error occured while retrieving category data.",
        error,
    });
   }
});
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const delReminder = await Rerminder.destroy({
            where: { id:id },
        });
        res.status(200).send({
            message: "Deleted Successfully",
            reminder: delReminder,
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occured while deleting reminder data.",
            error,
        });
    }
});
module.exports = router;