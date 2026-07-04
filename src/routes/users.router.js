import { Router } from "express";

const router = Router();

router.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Lucia" },
    { id: 2, name: "Martin" },
  ]);
});

export default router;