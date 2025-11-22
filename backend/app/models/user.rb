class User < ApplicationRecord
  has_secure_password
  
  enum role: { patient: 0, doctor: 1, admin: 2 }
  
  has_one :patient, dependent: :destroy
  has_one :doctor, dependent: :destroy
  
  validates :email, presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :password, length: { minimum: 6 }, if: :password_digest_changed?
  validates :role, presence: true
  validates :name, presence: true
  
  after_create :create_role_record
  
  private
  
  def create_role_record
    case role
    when 'patient'
      create_patient! unless patient
    when 'doctor'
      # Doctor record will be created by admin with additional info
    end
  end
end
