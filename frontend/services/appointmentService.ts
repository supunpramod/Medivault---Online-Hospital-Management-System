import axios from "axios";
import { Appointment } from "../types/appointment";

const API_URL = "http://localhost:5000/api/appointments"; 
// backend URL එකට adjust කරන්න

export const createAppointment = async (
  data: Appointment
): Promise<Appointment> => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

export const getAppointments = async (): Promise<Appointment[]> => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const updateAppointmentStatus = async (
  id: string,
  status: string
): Promise<Appointment> => {
  const response = await axios.patch(`${API_URL}/${id}`, { status });
  return response.data;
};

export const deleteAppointment = async (id: string) => {
  return axios.delete(`${API_URL}/${id}`);
};
