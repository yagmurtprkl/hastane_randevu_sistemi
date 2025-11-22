import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { User, Department, Doctor, AppointmentSlot, Appointment } from '../types';
import {
    getDepartments,
    getDoctors,
    getAppointmentSlots,
    getAppointments,
    createAppointment,
    cancelAppointment,
} from '../api';

interface PatientDashboardProps {
    user: User;
    onLogout: () => void;
}

function PatientDashboard({ user, onLogout }: PatientDashboardProps) {
    return (
        <div>
            <nav className="navbar">
                <h1>Hospital Appointment System</h1>
                <nav>
                    <span>Welcome, {user.name}</span>
                    <Link to="/patient/book" data-testid="book-appointment-link">Book Appointment</Link>
                    <Link to="/patient/appointments" data-testid="my-appointments-link">My Appointments</Link>
                    <button onClick={onLogout} className="logout-btn" data-testid="logout-btn">
                        Logout
                    </button>
                </nav>
            </nav>

            <div className="container">
                <Routes>
                    <Route path="/" element={<BookAppointment />} />
                    <Route path="/book" element={<BookAppointment />} />
                    <Route path="/appointments" element={<MyAppointments />} />
                </Routes>
            </div>
        </div>
    );
}

function BookAppointment() {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [slots, setSlots] = useState<AppointmentSlot[]>([]);
    const [selectedDepartment, setSelectedDepartment] = useState<number | null>(null);
    const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        getDepartments().then((res) => setDepartments(res.data));
    }, []);

    useEffect(() => {
        if (selectedDepartment) {
            getDoctors().then((res) => {
                const filtered = res.data.filter(
                    (d: Doctor) => d.department.id === selectedDepartment
                );
                setDoctors(filtered);
            });
        }
    }, [selectedDepartment]);

    useEffect(() => {
        if (selectedDoctor) {
            getAppointmentSlots({ doctor_id: selectedDoctor, available: true }).then((res) => {
                setSlots(res.data);
            });
        }
    }, [selectedDoctor]);

    const handleBookSlot = async (slotId: number, doctorId: number) => {
        setLoading(true);
        setMessage(null);

        try {
            await createAppointment({ appointment_slot_id: slotId, doctor_id: doctorId });
            setMessage({ type: 'success', text: 'Appointment booked successfully!' });
            setTimeout(() => navigate('/patient/appointments'), 2000);
        } catch (err: any) {
            setMessage({
                type: 'error',
                text: err.response?.data?.errors?.join(', ') || 'Failed to book appointment',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div data-testid="book-appointment-page">
            <h2>Book Appointment</h2>

            {message && (
                <div className={`alert alert-${message.type}`} data-testid="booking-message">
                    {message.text}
                </div>
            )}

            <div className="card">
                <div className="form-group">
                    <label>Select Department</label>
                    <select
                        value={selectedDepartment || ''}
                        onChange={(e) => {
                            setSelectedDepartment(Number(e.target.value));
                            setSelectedDoctor(null);
                            setSlots([]);
                        }}
                        data-testid="department-select"
                    >
                        <option value="">-- Select Department --</option>
                        {departments.map((dept) => (
                            <option key={dept.id} value={dept.id}>
                                {dept.name}
                            </option>
                        ))}
                    </select>
                </div>

                {selectedDepartment && (
                    <div className="form-group">
                        <label>Select Doctor</label>
                        <select
                            value={selectedDoctor || ''}
                            onChange={(e) => {
                                setSelectedDoctor(Number(e.target.value));
                            }}
                            data-testid="doctor-select"
                        >
                            <option value="">-- Select Doctor --</option>
                            {doctors.map((doc) => (
                                <option key={doc.id} value={doc.id}>
                                    {doc.name} - {doc.specialization}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>

            {selectedDoctor && slots.length > 0 && (
                <div className="card">
                    <h3>Available Slots</h3>
                    <div className="grid">
                        {slots.map((slot) => (
                            <div key={slot.id} className="card" data-testid="appointment-slot">
                                <p>
                                    <strong>{new Date(slot.start_time).toLocaleDateString()}</strong>
                                </p>
                                <p>
                                    {new Date(slot.start_time).toLocaleTimeString()} -{' '}
                                    {new Date(slot.end_time).toLocaleTimeString()}
                                </p>
                                <button
                                    onClick={() => handleBookSlot(slot.id, slot.doctor.id)}
                                    className="btn btn-success"
                                    disabled={loading}
                                    data-testid="book-slot-btn"
                                >
                                    Book
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {selectedDoctor && slots.length === 0 && (
                <div className="empty-state">No available slots for this doctor</div>
            )}
        </div>
    );
}

function MyAppointments() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAppointments();
    }, []);

    const loadAppointments = () => {
        getAppointments()
            .then((res) => setAppointments(res.data))
            .finally(() => setLoading(false));
    };

    const handleCancel = async (id: number) => {
        if (confirm('Are you sure you want to cancel this appointment?')) {
            await cancelAppointment(id);
            loadAppointments();
        }
    };

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div data-testid="my-appointments-page">
            <h2>My Appointments</h2>

            {appointments.length === 0 ? (
                <div className="empty-state">No appointments found</div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Doctor</th>
                            <th>Department</th>
                            <th>Date & Time</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((apt) => (
                            <tr key={apt.id} data-testid="appointment-row">
                                <td>{apt.doctor.name}</td>
                                <td>{apt.doctor.department}</td>
                                <td>
                                    {new Date(apt.slot.start_time).toLocaleDateString()}{' '}
                                    {new Date(apt.slot.start_time).toLocaleTimeString()}
                                </td>
                                <td>
                                    <span className={`status-badge status-${apt.status}`}>
                                        {apt.status}
                                    </span>
                                </td>
                                <td>
                                    {apt.status === 'pending' && (
                                        <button
                                            onClick={() => handleCancel(apt.id)}
                                            className="btn btn-danger"
                                            data-testid="cancel-appointment-btn"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default PatientDashboard;
