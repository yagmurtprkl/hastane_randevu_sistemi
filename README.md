# Hospital Appointment System

A complete full-stack hospital appointment management system with Rails 8 API backend and React + TypeScript frontend.

## 🏗️ Architecture

```
swift-photon/
├── backend/          # Rails 8 API-only + PostgreSQL
├── frontend/         # React + Vite + TypeScript
├── tests/           # Cypress E2E tests
└── demo/            # Demo video and materials
```

## 🚀 Features

### Backend (Rails 8 API)
- JWT authentication
- Role-based authorization (Admin, Doctor, Patient)
- RESTful API endpoints
- PostgreSQL database
- Comprehensive validations and error handling

### Frontend (React + TypeScript)
- Modern React with Vite
- TypeScript for type safety
- React Router for navigation
- Axios for API communication
- LocalStorage-based auth management
- Responsive UI with clean styling

### User Roles & Capabilities

**Admin:**
- Manage departments
- Manage doctors
- View all appointments

**Doctor:**
- Create/manage appointment slots
- View assigned appointments
- Update appointment status

**Patient:**
- Register and login
- Book appointments
- View/cancel appointments
- Browse departments and doctors

## 📋 Prerequisites

- Ruby 3.2+
- Rails 8.0+
- PostgreSQL 14+
- Node.js 18+
- npm or yarn

## 🔧 Setup Instructions

### 1. Backend Setup

```bash
cd backend

# Install dependencies
bundle install

# Setup database
rails db:create
rails db:migrate
rails db:seed

# Start server (port 3000)
rails server
```

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server (port 5173)
npm run dev
```

### 3. Running Cypress Tests

```bash
cd tests

# Install dependencies
npm install

# Run Cypress (with video recording)
npm run cypress:run

# Or open Cypress UI
npm run cypress:open
```

## 🎬 Demo Video

The system includes a complete demo video showcasing:
- Patient registration and appointment booking
- Doctor appointment management
- Admin department and doctor creation
- Turkish voiceover with synchronized subtitles

Demo files:
- `demo/demo_final.webp` - Screen recording
- `demo/demo_voiceover.wav` - Turkish narration
- `demo/demo_subtitles.srt` - Synchronized subtitles
- `demo/demo_script_tr.md` - Full script

## 🧪 Test Coverage

Cypress E2E tests cover:
1. Patient registration, login, and appointment booking
2. Double-booking prevention
3. Doctor appointment status updates
4. Admin department and doctor creation

## 🔐 Default Credentials

**Admin:**
- Email: admin@hospital.com
- Password: admin123

**Doctor:**
- Email: doctor1@hospital.com
- Password: doctor123

**Patient (seeded):**
- Email: patient1@hospital.com
- Password: patient123

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Departments
- `GET /api/departments` - List all departments
- `POST /api/departments` - Create department (Admin)
- `PUT /api/departments/:id` - Update department (Admin)
- `DELETE /api/departments/:id` - Delete department (Admin)

### Doctors
- `GET /api/doctors` - List all doctors
- `GET /api/doctors/:id` - Get doctor details
- `POST /api/doctors` - Create doctor (Admin)
- `PUT /api/doctors/:id` - Update doctor (Admin)

### Appointment Slots
- `GET /api/appointment_slots` - List available slots
- `POST /api/appointment_slots` - Create slot (Doctor)
- `DELETE /api/appointment_slots/:id` - Delete slot (Doctor)

### Appointments
- `GET /api/appointments` - List appointments (filtered by role)
- `POST /api/appointments` - Book appointment (Patient)
- `PUT /api/appointments/:id` - Update appointment status (Doctor)
- `DELETE /api/appointments/:id` - Cancel appointment (Patient)

## 🛠️ Technology Stack

**Backend:**
- Ruby on Rails 8
- PostgreSQL
- JWT (via bcrypt + custom implementation)
- Rack CORS

**Frontend:**
- React 18
- TypeScript
- Vite
- React Router
- Axios
- CSS Modules

**Testing:**
- Cypress
- Video recording enabled

## 📝 License

MIT
