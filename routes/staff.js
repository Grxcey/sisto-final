const express = require ('express');
const router = express.Router();

const {Staff} = require ("../models");

router.post("/new", async (req, res) => {
    try {
        const staff = req.body;
        await Staff.create(staff);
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
    const listOfStaff =  await Staff.findAll();
    res.status(200).json(listOfStaff);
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
        const { name, role, email, phone} = req.body;
        const updateStaff = await Staff.upadte(
            {
              name: name,
              role: role,
              email: email,
              phone: phone,
            },
            { where: { id:id }}
        );
        res.status(200).send({
            message:  "Successfully updated",
            data: updateStaff,
        });
         } catch (error) {
            res.status(500).send({
                message: "An error occured when updating staff record.",
                error,
            });
         }
});
module.exports = router;