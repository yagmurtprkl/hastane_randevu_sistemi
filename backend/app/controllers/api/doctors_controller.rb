class Api::DoctorsController < ApplicationController
  before_action :authorize_admin, only: [:create, :update, :destroy]
  skip_before_action :authenticate_request, only: [:index, :show]
  
  def index
    doctors = Doctor.includes(:user, :department).all
    render json: doctors.map { |d| doctor_response(d) }
  end
  
  def show
    doctor = Doctor.includes(:user, :department).find(params[:id])
    render json: doctor_response(doctor)
  end
  
  def create
    user = User.new(
      email: params[:email],
      password: params[:password],
      name: params[:name],
      role: 'doctor'
    )
    
    if user.save
      doctor = Doctor.new(
        user: user,
        department_id: params[:department_id],
        specialization: params[:specialization]
      )
      
      if doctor.save
        render json: doctor_response(doctor), status: :created
      else
        user.destroy
        render json: { errors: doctor.errors.full_messages }, status: :unprocessable_entity
      end
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def update
    doctor = Doctor.find(params[:id])
    
    if doctor.update(doctor_params)
      render json: doctor_response(doctor)
    else
      render json: { errors: doctor.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def destroy
    doctor = Doctor.find(params[:id])
    user = doctor.user
    doctor.destroy
    user.destroy
    head :no_content
  end
  
  private
  
  def doctor_params
    params.permit(:department_id, :specialization)
  end
  
  def doctor_response(doctor)
    {
      id: doctor.id,
      name: doctor.user_name,
      email: doctor.user_email,
      specialization: doctor.specialization,
      department: {
        id: doctor.department.id,
        name: doctor.department.name
      }
    }
  end
end
