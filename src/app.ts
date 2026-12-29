import express from "express";
import contactRoutes from "./routes/contact.routes";
import { logger } from "./middleware/logger";
import { errorHandler } from "./middleware/error.middleware";
import { NotFoundError } from "./errors/NotFoundError";

const app = express();

app.use(express.json());
app.use(logger);

app.get("/", (_req, res) => {
  res.status(200).json({ data: { message: "Contacts API is running" } });
});

app.use("/contacts", contactRoutes);

app.use((req, _res, next) => {
  next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
});

app.use(errorHandler);

export default app;
