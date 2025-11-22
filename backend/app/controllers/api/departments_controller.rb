class Api::DepartmentsController < ApplicationController
  before_action :authorize_admin, only: [:create, :update, :destroy]
  skip_before_action :authenticate_request, only: [:index]
  
  def index
    departments = Department.all.order(:name)
    render json: departments
  end
  
  def create
    department = Department.new(department_params)
    
    if department.save
      render json: department, status: :created
    else
      render json: { errors: department.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def update
    department = Department.find(params[:id])
    
    if department.update(department_params)
      render json: department
    else
      render json: { errors: department.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def destroy
    department = Department.find(params[:id])
    department.destroy
    head :no_content
  end
  
  private
  
  def department_params
    params.require(:department).permit(:name, :description)
  end
end
