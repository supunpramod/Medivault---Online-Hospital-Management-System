import { useEffect, useState } from "react";
import { Appointment } from "../types/appointment.ts";
import { getAppointments, deleteAppointment } from "../services/appointmentService";

const AppointmentList = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const data = await getAppointments();
    setAppointments(data);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteAppointment(id); // backend call
      // delete වුන appointment state එකෙන් remove කරනවා
      setAppointments((prev) => prev.filter((app) => app._id !== id));
    } catch (error) {
      console.error("Failed to delete appointment:", error);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-3">Appointments</h2>

      {appointments.map((app) => (
        <div key={app._id} className="border p-3 mb-2 rounded flex justify-between items-start">
          <div>
            <p><b>Patient:</b> {app.patientName}</p>
            <p><b>Doctor:</b> {app.doctorName}</p>
            <p><b>Date:</b> {app.date}</p>
            <p><b>Time:</b> {app.time}</p>
            <p><b>Status:</b> {app.status}</p>
            <p><b>Reason:</b> {app.reason}</p>
            <p><b>Notes:</b> {app.notes}</p>
          </div>
          <button
            onClick={() => handleDelete(app._id)}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default AppointmentList;
