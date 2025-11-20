import express from "express";
import { createCar, getCars, updateCar, deleteCar } from "../controllers/car.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { carValidator } from "../utils/validators.js";

const router = express.Router();

router.get("/", getCars);
router.post("/", protect, validate(carValidator), createCar);
router.put("/:id", protect, validate(carValidator), updateCar);
router.delete("/:id", protect, deleteCar);

export default router;
