import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { User, Appointment, AppointmentSlot } from '../types';
import {
    getAppointments,
    updateAppointment,
    getAppointmentSlots,
    createAppointmentSlot,
    deleteAppointmentSlot,
} from '../api';

interface DoctorDashboardProps {
    user: User;
    onLogout: () => void;
}

function DoctorDashboard({ user, onLogout }: DoctorDashboardProps) {
    return (
        <div>
            <nav className="navbar">
                <h1>Hospital Appointment System</h1>
                <nav>
                    <span>Welcome, Dr. {user.name}</span>
                    <Link to="/doctor/appointments" data-testid="doctor-appointments-link">
                        Appointments
                    </Link>
                    <Link to="/doctor/slots" data-testid="doctor-slots-link">
                        Manage Slots
                    </Link>
                    <button onClick={onLogout} className="logout-btn" data-testid="logout-btn">
                        Logout
                    </button>
                </nav>
            </nav>

            <div className="container">
                <Routes>
                    <Route path="/" element={<DoctorAppointments />} />
                    <Route path="/appointments" element={<DoctorAppointments />} />
                    <Route path="/slots" element={<ManageSlots />} />
                </Routes>
            </div>
        </div>
    );
}

function DoctorAppointments() {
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

    const handleStatusUpdate = async (id: number, status: string) => {
        await updateAppointment(id, status);
        loadAppointments();
    };

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div data-testid="doctor-appointments-page">
            <h2>My Appointments</h2>

            {appointments.length === 0 ? (
                <div className="empty-state">No appointments found</div>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Patient</th>
                            <th>Date & Time</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((apt) => (
                            <tr key={apt.id} data-testid="doctor-appointment-row">
                                <td>
                                    {apt.patient.name}
                                    <br />
                                    <small>{apt.patient.email}</small>
                                </td>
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
                                            onClick={() => handleStatusUpdate(apt.id, 'confirmed')}
                                            className="btn btn-success"
                                            data-testid="confirm-appointment-btn"
                                        >
                                            Confirm
                                        </button>
                                    )}
                                    {apt.status === 'confirmed' && (
                                        <button
                                            onClick={() => handleStatusUpdate(apt.id, 'completed')}
                                            className="btn btn-primary"
                                            data-testid="complete-appointment-btn"
                                        >
                                            Complete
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

function ManageSlots() {
    const [slots, setSlots] = useState<AppointmentSlot[]>([]);
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    useEffect(() => {
        loadSlots();
    }, []);

    const loadSlots = () => {
        getAppointmentSlots({ available: false }).then((res) => setSlots(res.data));
    };

    const handleCreateSlot = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            await createAppointmentSlot({ start_time: startTime, end_time: endTime });
            setMessage({ type: 'success', text: 'Slot created successfully!' });
            setStartTime('');
            setEndTime('');
            loadSlots();
        } catch (err: any) {
            setMessage({
                type: 'error',
                text: err.response?.data?.errors?.join(', ') || 'Failed to create slot',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteSlot = async (id: number) => {
        if (confirm('Are you sure you want to delete this slot?')) {
            await deleteAppointmentSlot(id);
            loadSlots();
        }
    };

    return (
        <div data-testid="manage-slots-page">
            <h2>Manage Appointment Slots</h2>

            {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

            <div className="card">
                <h3>Create New Slot</h3>
                <form onSubmit={handleCreateSlot}>
                    <div className="form-group">
                        <label>Start Time</label>
                        <input
                            type="datetime-local"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                            required
                            data-testid="slot-start-time"
                        />
                    </div>

                    <div className="form-group">
                        <label>End Time</label>
                        <input
                            type="datetime-local"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                            required
                            data-testid="slot-end-time"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        data-testid="create-slot-btn"
                    >
                        Create Slot
                    </button>
                </form>
            </div>

            <div className="card">
                <h3>My Slots</h3>
                {slots.length === 0 ? (
                    <div className="empty-state">No slots created yet</div>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {slots.map((slot) => (
                                <tr key={slot.id} data-testid="slot-row">
                                    <td>{new Date(slot.start_time).toLocaleDateString()}</td>
                                    <td>
                                        {new Date(slot.start_time).toLocaleTimeString()} -{' '}
                                        {new Date(slot.end_time).toLocaleTimeString()}
                                    </td>
                                    <td>
                                        {slot.available ? (
                                            <span className="status-badge status-confirmed">Available</span>
                                        ) : (
                                            <span className="status-badge status-cancelled">Booked</span>
                                        )}
                                    </td>
                                    <td>
                                        {slot.available && (
                                            <button
                                                onClick={() => handleDeleteSlot(slot.id)}
                                                className="btn btn-danger"
                                                data-testid="delete-slot-btn"
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default DoctorDashboard;
