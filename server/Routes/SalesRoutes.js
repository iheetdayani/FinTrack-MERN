
import express from "express";

import {
  createTransection,
  DeleteTransection,
  GetAllTransectionByID,
  UpdateTransection,
  GetAllTransection
} from "../Controllers/SalesController.js";

const router = express.Router();

router.post("/", createTransection);

router.get("/", GetAllTransection);

router.get("/:id", GetAllTransectionByID);

router.delete("/:id", DeleteTransection);

router.put("/:id", UpdateTransection);

export default router;
