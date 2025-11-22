class Api::AppointmentSlotsController < ApplicationController
  skip_before_action :authenticate_request, only: [:index]
  
  def index
    slots = AppointmentSlot.includes(:doctor => [:user, :department])
    
    # Filter by doctor if specified
    slots = slots.where(doctor_id: params[:doctor_id]) if params[:doctor_id].present?
    
    # Filter by department if specified
    if params[:department_id].present?
      slots = slots.joins(:doctor).where(doctors: { department_id: params[:department_id] })
    end
    
    # Only show available and upcoming slots by default
    if params[:available] != 'false'
      slots = slots.available.upcoming
    end
    
    slots = slots.order(:start_time)
    
    render json: slots.map { |s| slot_response(s) }
  end
  
  def create
    return authorize_doctor unless current_user.doctor?
    
    doctor = current_user.doctor
    slot = doctor.appointment_slots.new(slot_params)
    
    if slot.save
      render json: slot_response(slot), status: :created
    else
      render json: { errors: slot.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def destroy
    slot = AppointmentSlot.find(params[:id])
    
    # Only the doctor who owns the slot can delete it
    if current_user.doctor? && slot.doctor_id == current_user.doctor.id
      slot.destroy
      head :no_content
    else
      render json: { error: 'Forbidden' }, status: :forbidden
    end
  end
  
  private
  
  def slot_params
    params.permit(:start_time, :end_time)
  end
  
  def slot_response(slot)
    {
      id: slot.id,
      start_time: slot.start_time,
      end_time: slot.end_time,
      available: slot.available?,
      doctor: {
        id: slot.doctor.id,
        name: slot.doctor.user_name,
        specialization: slot.doctor.specialization,
        department: {
          id: slot.doctor.department.id,
          name: slot.doctor.department.name
        }
      }
    }
  end
end
