import { Router } from "express";
import { generateMockUsers } from "../mocks/users.mock.js";
import { generateMockPets } from "../mocks/pets.mock.js";
import { UserModel } from "../models/user.model.js";
import { PetModel } from "../models/pet.model.js";

const router = Router();

/**
 * GET /api/mocks/mockingpets
 */
router.get("/mockingpets", (req, res) => {
  const pets = generateMockPets(100);
  res.json({ status: "success", payload: pets });
});

/**
 * GET /api/mocks/mockingusers
 */
router.get("/mockingusers", (req, res) => {
  const users = generateMockUsers(50);
  res.json({ status: "success", payload: users });
});

/**
 * POST /api/mocks/generateData
 */
router.post("/generateData", async (req, res) => {
  const { users = 0, pets = 0 } = req.body;

  const mockUsers = generateMockUsers(Number(users));
  const mockPets = generateMockPets(Number(pets));

  await UserModel.insertMany(mockUsers);
  await PetModel.insertMany(mockPets);

  res.json({
    status: "success",
    message: "Datos generados e insertados correctamente"
  });
});

export default router;
