class Api::AuthController < ApplicationController
  skip_before_action :authenticate_request, only: [:register, :login]
  
  def register
    user = User.new(user_params)
    user.role = params[:role] || 'patient'
    
    if user.save
      token = JsonWebToken.encode(user_id: user.id)
      render json: { 
        token: token, 
        user: user_response(user)
      }, status: :created
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def login
    user = User.find_by(email: params[:email])
    
    if user&.authenticate(params[:password])
      token = JsonWebToken.encode(user_id: user.id)
      render json: { 
        token: token, 
        user: user_response(user)
      }
    else
      render json: { error: 'Invalid email or password' }, status: :unauthorized
    end
  end
  
  def me
    render json: { user: user_response(current_user) }
  end
  
  private
  
  def user_params
    params.permit(:email, :password, :name, :role)
  end
  
  def user_response(user)
    {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      patient_id: user.patient&.id,
      doctor_id: user.doctor&.id
    }
  end
end
