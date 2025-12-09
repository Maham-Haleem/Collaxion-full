import express from "express";
import {
  getAllMoUs,
  createMoU,
  updateStatus,
  updateMoU,
  deleteMoU,
  addSignature
} from "../controllers/mou.controller.js";

const router = express.Router();

router.get("/all", getAllMoUs);
router.post("/create", createMoU);
router.patch("/status/:id", updateStatus);
router.put("/:id", updateMoU);           // Add this line
router.delete("/:id", deleteMoU);        // Add this line
router.post("/:id/add-signature", addSignature);  // Add this line

export default router;