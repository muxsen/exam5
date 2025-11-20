import express from "express";
import { createCategory, getCategories, updateCategory, deleteCategory, getCarsByCategory } from "../controllers/category.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { categoryValidator } from "../utils/validators.js";

const router = express.Router();

router.get("/", getCategories);
router.get("/:id/cars", getCarsByCategory);
router.post("/", protect, validate(categoryValidator), createCategory);
router.put("/:id", protect, validate(categoryValidator), updateCategory);
router.delete("/:id", protect, deleteCategory);

export default router;
