import { Router } from "express";

const router = Router();

// Obtener todas las adopciones
router.get("/", async (req, res) => {
  try {
    res.status(200).json({ message: "Lista de adopciones" });
  } catch (error) {
    res.status(500).json({ error: "Error interno" });
  }
});

// Crear adopción
router.post("/", async (req, res) => {
  try {
    const { user, pet } = req.body;

    if (!user || !pet) {
      return res.status(400).json({ error: "Faltan datos" });
    }

    res.status(201).json({ message: "Adopción creada" });
  } catch (error) {
    res.status(500).json({ error: "Error interno" });
  }
});

export default router;
