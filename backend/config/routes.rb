Rails.application.routes.draw do
  namespace :api do
    # Authentication
    post 'auth/register', to: 'auth#register'
    post 'auth/login', to: 'auth#login'
    get 'auth/me', to: 'auth#me'
    
    # Departments
    resources :departments, only: [:index, :create, :update, :destroy]
    
    # Doctors
    resources :doctors, only: [:index, :show, :create, :update, :destroy]
    
    # Patients
    resources :patients, only: [:index, :show, :update]
    
    # Appointment Slots
    resources :appointment_slots, only: [:index, :create, :destroy]
    
    # Appointments
    resources :appointments, only: [:index, :create, :update, :destroy]
  end
  
  get "up" => "rails/health#show", as: :rails_health_check
end
