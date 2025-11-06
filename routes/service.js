const express = require ('express');
const router = express.Router();

const {Service} = require ("../models");

router.post("/new", async (req, res) => {
    try {
        const service = req.body;
        await Service.create(service);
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
    const listOfService =  await Service.findAll();
    res.status(200).json(listOfService);
   } catch (error) {
    res.status(500).send({
        message: "An error occured while retrieving category data.",
        error,
    });
   }
});
router.put("/:id", async (req, res) =>{
    try {
        const id = req.params.id;
        const {name, description, price } = req.body;
        const updateService = await Service.update(
            {
                name: name,
                description: description,
                price: price,
            },
            { where: { id:id } }
        );
        res.status(200).send({
           message: "Successfully updated",
           data: updateService,
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occured when updating service record.",
            error,
        });
    }
});
module.exports = router;