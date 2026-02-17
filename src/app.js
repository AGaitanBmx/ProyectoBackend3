import express from "express";
import adoptionRouter from "./routes/adoption.router.js";
import mongoose from "mongoose";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUiExpress from "swagger-ui-express";
import mocksRouter from "./routes/mocks.router.js";
import usersRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";

const app = express();

const swaggerOptions = {
  definition: {
    openapi: "3.0.1",
    info: {
      title: "API Backend 3",
      description: "Documentación Users"
    }
  },
  apis: ["./docs/*.yaml"]
};

const specs = swaggerJsdoc(swaggerOptions);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/apidocs", swaggerUiExpress.serve, swaggerUiExpress.setup(specs));

mongoose.connect("mongodb://host.docker.internal:27017/")
  .then(() => console.log("🟢 MongoDB conectado"))
  .catch(err => console.error(err));

app.use("/api/mocks", mocksRouter);
app.use("/api/users", usersRouter);
app.use("/api/pets", petsRouter);
app.use("/api/adoptions", adoptionRouter);


export default app;