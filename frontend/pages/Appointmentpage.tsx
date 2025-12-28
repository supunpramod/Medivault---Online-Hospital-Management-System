import { useState, ChangeEvent, FormEvent } from "react";
import { Appointment } from "../types/appointment";
import { createAppointment } from "../services/appointmentService";

const AppointmentForm = () => {
  const [formData, setFormData] = useState<Appointment>({
    patientName: "",
    doctorName: "",
    date: "",
    time: "",
    reason: "",
    notes: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await createAppointment(formData);
      alert("Appointment created successfully ✅");

      setFormData({
        patientName: "",
        doctorName: "",
        date: "",
        time: "",
        reason: "",
        notes: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error creating appointment ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-3 flex flex-col">
      {/* Patient ID */}
      <div>
        <label htmlFor="patientName" className="block text-sm font-medium mb-1">Patient Name</label>
        <input
          id="patientName"
          type="text"
          name="patientName"
          placeholder="patient Name"
          value={formData.patientId}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
      </div>

      {/* Doctor ID */}
      <div>
        <label htmlFor="doctorName" className="block text-sm font-medium mb-1">Doctor Name</label>
        <input
          id="doctorName"
          type="text"
          name="doctorName"
          placeholder="Enter Doctor Name"
          value={formData.doctorId}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
      </div>

      {/* Date */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium mb-1">Appointment Date</label>
        <input
          id="date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
      </div>

      {/* Time */}
      <div>
        <label htmlFor="time" className="block text-sm font-medium mb-1">Appointment Time</label>
        <input
          id="time"
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
      </div>

      {/* Reason */}
      <div>
        <label htmlFor="reason" className="block text-sm font-medium mb-1">Reason for Visit</label>
        <textarea
          id="reason"
          name="reason"
          placeholder="Describe the reason"
          value={formData.reason}
          onChange={handleChange}
          className="border p-2 w-full"
        />
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium mb-1">Additional Notes</label>
        <textarea
          id="notes"
          name="notes"
          placeholder="Any extra details"
          value={formData.notes}
          onChange={handleChange}
          className="border p-2 w-full"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
      >
        Create Appointment
      </button>
    </form>
  );
};

export default AppointmentForm;