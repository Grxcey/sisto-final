const express = require ('express');
const router = express.Router();

const {Booking} = require ('../models');

router.post("/new", async (req, res) => {
    try {
        const booking = req.body;
        console.log(booking)
        await Booking.create(booking);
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
    const listOfBooking =  await Booking.findAll();
    res.status(200).json(listOfBooking);
   } catch (error) {
    res.status(500).send({
        message: "An error occured while retrieving category data.",
        error,
    });
   }
});
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { start_time, end_time, status} = req.body;
        const updateBooking = await Booking.upadte(
            {
              start_time: start_time,
              end_time: end_time,
              status: status,
            },
            { where: { id:id }}
        );
        res.status(200).send({
            message:  "Successfully updated",
            data: updateBooking,
        });
         } catch (error) {
            res.status(500).send({
                message: "An error occured when updating booking record.",
                error,
            });
         }
});
module.exports = router;