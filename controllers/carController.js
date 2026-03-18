const carService = require('../services/carService');

exports.getAllCars = async (req, res) => {
    try {
        const cars = await carService.getAll(req.query.make);
        res.json(cars);
    } catch (error) {
        res.status(500).json({ error: "Error during getting information from db" });
    }
};

exports.getCarById = async (req, res) => {
    try {
        const car = await carService.getById(parseInt(req.params.id));
        if (!car) return res.status(404).json({ error: "Car is not found" });
        res.json(car);
    } catch (error) {
        res.status(500).json({ error: "Error during getting information from db" });
    }
};

exports.createCar = async (req, res) => {
    try {
        const newCar = await carService.create(req.body);
        res.status(201).json(newCar);
    } catch (error) {
        res.status(500).json({ error: "Error during creating" });
    }
};

exports.updateCar = async (req, res) => {
    try {
        const car = await carService.update(parseInt(req.params.id), req.body);
        if (!car) return res.status(404).json({ error: "Car was not found" });
        res.json(car);
    } catch (error) {
        res.status(500).json({ error: "Error during updating information" });
    }
};

exports.deleteCar = async (req, res) => {
    try {
        const car = await carService.delete(parseInt(req.params.id));
        if (!car) return res.status(404).json({ error: "Car was not found" });
        res.json(car);
    } catch (error) {
        res.status(500).json({ error: "Error during deleting information from db" });
    }
};

exports.validateCar = (req, res, next) => {
    const { number, year, make, owner } = req.body;
    const currentYear = new Date().getFullYear();
    if (!number || !make || !owner || typeof year !== 'number' || year < 1900 || year > currentYear) {
        return res.status(400).json({ error: 'Pasted data is not correct' });
    }
    next();
};