import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { User, Department, Doctor } from '../types';
import {
    getDepartments,
    createDepartment,
    deleteDepartment,
    getDoctors,
    createDoctor,
    deleteDoctor,
} from '../api';

interface AdminDashboardProps {
    user: User;
    onLogout: () => void;
}

function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
    return (
        <div>
            <nav className="navbar">
                <h1>Hospital Appointment System</h1>
                <nav>
                    <span>Welcome, {user.name} (Admin)</span>
                    <Link to="/admin/departments" data-testid="admin-departments-link">
                        Departments
                    </Link>
                    <Link to="/admin/doctors" data-testid="admin-doctors-link">
                        Doctors
                    </Link>
                    <button onClick={onLogout} className="logout-btn" data-testid="logout-btn">
                        Logout
                    </button>
                </nav>
            </nav>

            <div className="container">
                <Routes>
                    <Route path="/" element={<ManageDepartments />} />
                    <Route path="/departments" element={<ManageDepartments />} />
                    <Route path="/doctors" element={<ManageDoctors />} />
                </Routes>
            </div>
        </div>
    );
}

function ManageDepartments() {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = () => {
        getDepartments().then((res) => setDepartments(res.data));
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            await createDepartment({ name, description });
            setMessage({ type: 'success', text: 'Department created successfully!' });
            setName('');
            setDescription('');
            loadDepartments();
        } catch (err: any) {
            setMessage({
                type: 'error',
                text: err.response?.data?.errors?.join(', ') || 'Failed to create department',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this department?')) {
            await deleteDepartment(id);
            loadDepartments();
        }
    };

    return (
        <div data-testid="manage-departments-page">
            <h2>Manage Departments</h2>

            {message && <div className={`alert alert-${message.type}`} data-testid="department-message">{message.text}</div>}

            <div className="card">
                <h3>Create New Department</h3>
                <form onSubmit={handleCreate}>
                    <div className="form-group">
                        <label>Department Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            data-testid="department-name"
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            rows={3}
                            data-testid="department-description"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        data-testid="create-department-btn"
                    >
                        Create Department
                    </button>
                </form>
            </div>

            <div className="card">
                <h3>Existing Departments</h3>
                {departments.length === 0 ? (
                    <div className="empty-state">No departments found</div>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {departments.map((dept) => (
                                <tr key={dept.id} data-testid="department-row">
                                    <td>{dept.name}</td>
                                    <td>{dept.description}</td>
                                    <td>
                                        <button
                                            onClick={() => handleDelete(dept.id)}
                                            className="btn btn-danger"
                                            data-testid="delete-department-btn"
                                        >
                                            Delete
                                        </button>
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

function ManageDoctors() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [departments, setDepartments] = useState<Department[]>([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [departmentId, setDepartmentId] = useState<number | null>(null);
    const [specialization, setSpecialization] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    useEffect(() => {
        loadDoctors();
        getDepartments().then((res) => setDepartments(res.data));
    }, []);

    const loadDoctors = () => {
        getDoctors().then((res) => setDoctors(res.data));
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            await createDoctor({
                name,
                email,
                password,
                department_id: departmentId!,
                specialization,
            });
            setMessage({ type: 'success', text: 'Doctor created successfully!' });
            setName('');
            setEmail('');
            setPassword('');
            setDepartmentId(null);
            setSpecialization('');
            loadDoctors();
        } catch (err: any) {
            setMessage({
                type: 'error',
                text: err.response?.data?.errors?.join(', ') || 'Failed to create doctor',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this doctor?')) {
            await deleteDoctor(id);
            loadDoctors();
        }
    };

    return (
        <div data-testid="manage-doctors-page">
            <h2>Manage Doctors</h2>

            {message && <div className={`alert alert-${message.type}`} data-testid="doctor-message">{message.text}</div>}

            <div className="card">
                <h3>Create New Doctor</h3>
                <form onSubmit={handleCreate}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            data-testid="doctor-name"
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            data-testid="doctor-email"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={6}
                            data-testid="doctor-password"
                        />
                    </div>

                    <div className="form-group">
                        <label>Department</label>
                        <select
                            value={departmentId || ''}
                            onChange={(e) => setDepartmentId(Number(e.target.value))}
                            required
                            data-testid="doctor-department"
                        >
                            <option value="">-- Select Department --</option>
                            {departments.map((dept) => (
                                <option key={dept.id} value={dept.id}>
                                    {dept.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Specialization</label>
                        <input
                            type="text"
                            value={specialization}
                            onChange={(e) => setSpecialization(e.target.value)}
                            required
                            data-testid="doctor-specialization"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        data-testid="create-doctor-btn"
                    >
                        Create Doctor
                    </button>
                </form>
            </div>

            <div className="card">
                <h3>Existing Doctors</h3>
                {doctors.length === 0 ? (
                    <div className="empty-state">No doctors found</div>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Specialization</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {doctors.map((doc) => (
                                <tr key={doc.id} data-testid="doctor-row">
                                    <td>{doc.name}</td>
                                    <td>{doc.email}</td>
                                    <td>{doc.department.name}</td>
                                    <td>{doc.specialization}</td>
                                    <td>
                                        <button
                                            onClick={() => handleDelete(doc.id)}
                                            className="btn btn-danger"
                                            data-testid="delete-doctor-btn"
                                        >
                                            Delete
                                        </button>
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

export default AdminDashboard;
