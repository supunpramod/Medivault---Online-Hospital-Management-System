import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    doctorName: { type: String , required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    status: { 
      type: String, 
      enum: ["pending", "confirmed", "completed", "cancelled"], 
      default: "pending" 
    },
    reason: { type: String },
    notes: { type: String }
  },
  {
    timestamps: true // automatically adds createdAt & updatedAt
  }
);

export default mongoose.model("Appointment", appointmentSchema);
