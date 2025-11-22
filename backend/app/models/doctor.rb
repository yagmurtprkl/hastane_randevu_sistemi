class Doctor < ApplicationRecord
  belongs_to :user
  belongs_to :department
  has_many :appointment_slots, dependent: :destroy
  has_many :appointments, dependent: :destroy
  
  validates :specialization, presence: true
  validates :user_id, uniqueness: true
  validates :department_id, presence: true
  
  delegate :name, :email, to: :user, prefix: true
end
