describe('Hospital Appointment Demo', () => {
    // Helper to move cursor overlay (already injected by support/e2e.js)
    const log = (msg) => {
        cy.log(msg);
    };

    it('Login → Admin → Doctor → Patient booking flow', () => {
        // 1. Open app
        cy.visit('http://localhost:5173');
        log('Opening application');

        // 2. Login screen
        cy.get('input[name="email"]').should('be.visible').type('admin@example.com');
        log('Filling email');
        cy.get('input[name="password"]').should('be.visible').type('password');
        log('Filling password');
        cy.get('button').contains(/login/i).should('be.visible').click();
        log('Submitting login form');

        // Wait for dashboard to load
        cy.contains('Dashboard').should('be.visible');
        log('Login successful');

        // 3. Admin workflow – manage departments (example)
        cy.get('[data-cy="admin-nav"]').click();
        log('Navigating to admin dashboard');
        cy.contains('Manage Departments').should('be.visible');
        // Simulate adding a department (click + fill)
        cy.get('[data-cy="add-department-button"]').click();
        cy.get('[data-cy="department-name-input"]').type('Cardiology');
        cy.get('[data-cy="save-department-button"]').click();
        log('Admin created a new department');

        // 4. Doctor workflow – view appointments
        cy.get('[data-cy="doctor-nav"]').click();
        log('Navigating to doctor dashboard');
        cy.contains('My Appointments').should('be.visible');
        log('Doctor views appointments');

        // 5. Patient booking flow
        cy.get('[data-cy="patient-nav"]').click();
        log('Navigating to patient dashboard');
        cy.contains('Book Appointment').should('be.visible').click();
        // Select department & doctor
        cy.get('[data-cy="department-select"]').select('Cardiology');
        cy.get('[data-cy="doctor-select"]').select('Dr. Smith');
        // Pick date & time (simple input)
        cy.get('[data-cy="date-input"]').type('2025-12-01');
        cy.get('[data-cy="time-select"]').select('10:00 AM');
        cy.get('[data-cy="submit-appointment"]').click();
        log('Patient creates an appointment');
        cy.contains('Appointment created successfully').should('be.visible');
        log('Appointment created successfully');
    });
});
