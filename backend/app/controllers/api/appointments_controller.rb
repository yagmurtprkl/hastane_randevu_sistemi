class Api::AppointmentsController < ApplicationController
  def index
    appointments = case current_user.role
    when 'patient'
      current_user.patient.appointments
    when 'doctor'
      current_user.doctor.appointments
    when 'admin'
      Appointment.all
    end
    
    appointments = appointments.includes(
      :patient => :user,
      :doctor => [:user, :department],
      :appointment_slot
    ).order('appointment_slots.start_time DESC')
    
    render json: appointments.map { |a| appointment_response(a) }
  end
  
  def create
    return authorize_patient unless current_user.patient?
    
    appointment = current_user.patient.appointments.new(
      appointment_slot_id: params[:appointment_slot_id],
      doctor_id: params[:doctor_id]
    )
    
    if appointment.save
      render json: appointment_response(appointment), status: :created
    else
      render json: { errors: appointment.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def update
    appointment = Appointment.find(params[:id])
    
    # Doctors can update status
    if current_user.doctor? && appointment.doctor_id == current_user.doctor.id
      if appointment.update(status: params[:status])
        render json: appointment_response(appointment)
      else
        render json: { errors: appointment.errors.full_messages }, status: :unprocessable_entity
      end
    else
      render json: { error: 'Forbidden' }, status: :forbidden
    end
  end
  
  def destroy
    appointment = Appointment.find(params[:id])
    
    # Patients can cancel their own appointments
    if current_user.patient? && appointment.patient_id == current_user.patient.id
      appointment.update(status: :cancelled)
      head :no_content
    else
      render json: { error: 'Forbidden' }, status: :forbidden
    end
  end
  
  private
  
  def appointment_response(appointment)
    {
      id: appointment.id,
      status: appointment.status,
      patient: {
        id: appointment.patient.id,
        name: appointment.patient.user_name,
        email: appointment.patient.user_email
      },
      doctor: {
        id: appointment.doctor.id,
        name: appointment.doctor.user_name,
        specialization: appointment.doctor.specialization,
        department: appointment.doctor.department.name
      },
      slot: {
        id: appointment.appointment_slot.id,
        start_time: appointment.appointment_slot.start_time,
        end_time: appointment.appointment_slot.end_time
      }
    }
  end
end
