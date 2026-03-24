import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import requestRoutes from "./routes/requestRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.send('API is running 🚀');
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);

// Centralized error handler
app.use(errorHandler);

export default app;