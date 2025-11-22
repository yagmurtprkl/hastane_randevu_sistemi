export interface User {
    id: number;
    email: string;
    name: string;
    role: 'patient' | 'doctor' | 'admin';
    patient_id?: number;
    doctor_id?: number;
}

export interface Department {
    id: number;
    name: string;
    description: string;
}

export interface Doctor {
    id: number;
    name: string;
    email: string;
    specialization: string;
    department: {
        id: number;
        name: string;
    };
}

export interface AppointmentSlot {
    id: number;
    start_time: string;
    end_time: string;
    available: boolean;
    doctor: Doctor;
}

export interface Appointment {
    id: number;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    patient: {
        id: number;
        name: string;
        email: string;
    };
    doctor: {
        id: number;
        name: string;
        specialization: string;
        department: string;
    };
    slot: {
        id: number;
        start_time: string;
        end_time: string;
    };
}
