import express from "express";
import { 
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointmentById,
  deleteAppointmentById
} from "../controllers/appointmentController.js";

const router = express.Router();

router.post("/", createAppointment);
router.get("/", getAppointments);
router.get("/:id", getAppointmentById);
router.put("/:id", updateAppointmentById);
router.delete("/:id", deleteAppointmentById);

export default router;
