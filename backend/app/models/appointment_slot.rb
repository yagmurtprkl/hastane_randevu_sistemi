class AppointmentSlot < ApplicationRecord
  belongs_to :doctor
  has_one :appointment, dependent: :nullify
  
  validates :start_time, presence: true
  validates :end_time, presence: true
  validate :end_time_after_start_time
  validate :no_overlapping_slots
  
  scope :available, -> { where.not(id: Appointment.select(:appointment_slot_id)) }
  scope :upcoming, -> { where('start_time > ?', Time.current) }
  
  def available?
    appointment.nil?
  end
  
  private
  
  def end_time_after_start_time
    return if end_time.blank? || start_time.blank?
    
    if end_time <= start_time
      errors.add(:end_time, "must be after start time")
    end
  end
  
  def no_overlapping_slots
    return if doctor_id.blank? || start_time.blank? || end_time.blank?
    
    overlapping = AppointmentSlot.where(doctor_id: doctor_id)
                                  .where.not(id: id)
                                  .where("start_time < ? AND end_time > ?", end_time, start_time)
    
    if overlapping.exists?
      errors.add(:base, "Time slot overlaps with existing slot")
    end
  end
end
