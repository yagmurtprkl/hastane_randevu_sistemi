import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth
export const register = (data: { email: string; password: string; name: string; role?: string }) =>
    api.post('/auth/register', data);

export const login = (email: string, password: string) =>
    api.post('/auth/login', { email, password });

export const getCurrentUser = () => api.get('/auth/me');

// Departments
export const getDepartments = () => api.get('/departments');
export const createDepartment = (data: { name: string; description: string }) =>
    api.post('/departments', { department: data });
export const updateDepartment = (id: number, data: { name: string; description: string }) =>
    api.put(`/departments/${id}`, { department: data });
export const deleteDepartment = (id: number) => api.delete(`/departments/${id}`);

// Doctors
export const getDoctors = () => api.get('/doctors');
export const getDoctor = (id: number) => api.get(`/doctors/${id}`);
export const createDoctor = (data: {
    email: string;
    password: string;
    name: string;
    department_id: number;
    specialization: string;
}) => api.post('/doctors', data);
export const updateDoctor = (id: number, data: { department_id?: number; specialization?: string }) =>
    api.put(`/doctors/${id}`, data);
export const deleteDoctor = (id: number) => api.delete(`/doctors/${id}`);

// Appointment Slots
export const getAppointmentSlots = (params?: {
    doctor_id?: number;
    department_id?: number;
    available?: boolean;
}) => api.get('/appointment_slots', { params });

export const createAppointmentSlot = (data: { start_time: string; end_time: string }) =>
    api.post('/appointment_slots', data);

export const deleteAppointmentSlot = (id: number) => api.delete(`/appointment_slots/${id}`);

// Appointments
export const getAppointments = () => api.get('/appointments');
export const createAppointment = (data: { appointment_slot_id: number; doctor_id: number }) =>
    api.post('/appointments', data);
export const updateAppointment = (id: number, status: string) =>
    api.put(`/appointments/${id}`, { status });
export const cancelAppointment = (id: number) => api.delete(`/appointments/${id}`);

export default api;
