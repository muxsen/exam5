import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import carRoutes from "./routes/car.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { logger } from "./utils/logger.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cars", carRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    logger.info("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}
      
Регистрация	POST	http://localhost:5000/api/auth/register

Логин	POST	http://localhost:5000/api/auth/login

Refresh token	POST	http://localhost:5000/api/auth/refresh-token

Logout	POST	http://localhost:5000/api/auth/logout

Forgot password	POST	http://localhost:5000/api/auth/forgot-password

Verify code	POST	http://localhost:5000/api/auth/verify-code

Change password	POST	http://localhost:5000/api/auth/change-password

Получить все категории	GET	http://localhost:5000/api/categories

Создать категорию	POST	http://localhost:5000/api/categories

Обновить категорию	PUT	http://localhost:5000/api/categories/:id

Удалить категорию	DELETE	http://localhost:5000/api/categories/:id

Получить машины категории	GET	http://localhost:5000/api/categories/:id/cars

Получить все машины	GET	http://localhost:5000/api/cars

Создать машину	POST	http://localhost:5000/api/cars

Обновить машину	PUT	http://localhost:5000/api/cars/:id

Удалить машину	DELETE	http://localhost:5000/api/cars/:id`));
  })
  .catch((err) => {
    logger.error("DB Connection Error: " + err.message);
  });
