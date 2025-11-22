class Appointment < ApplicationRecord
  belongs_to :patient
  belongs_to :doctor
  belongs_to :appointment_slot
  
  enum status: { pending: 0, confirmed: 1, completed: 2, cancelled: 3 }
  
  validates :appointment_slot_id, uniqueness: true, presence: true
  validates :status, presence: true
  validate :slot_must_be_available
  
  before_validation :set_default_status, on: :create
  
  private
  
  def set_default_status
    self.status ||= :pending
  end
  
  def slot_must_be_available
    return if appointment_slot_id.blank?
    
    existing = Appointment.where(appointment_slot_id: appointment_slot_id)
                          .where.not(id: id)
                          .where.not(status: :cancelled)
    
    if existing.exists?
      errors.add(:appointment_slot_id, "is already booked")
    end
  end
end
