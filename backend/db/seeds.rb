# Clear existing data
Appointment.destroy_all
AppointmentSlot.destroy_all
Patient.destroy_all
Doctor.destroy_all
Department.destroy_all
User.destroy_all

puts "Creating admin user..."
admin = User.create!(
  email: 'admin@hospital.com',
  password: 'admin123',
  name: 'Admin User',
  role: 'admin'
)

puts "Creating departments..."
cardiology = Department.create!(
  name: 'Cardiology',
  description: 'Heart and cardiovascular system specialists'
)

neurology = Department.create!(
  name: 'Neurology',
  description: 'Brain and nervous system specialists'
)

orthopedics = Department.create!(
  name: 'Orthopedics',
  description: 'Bone, joint, and muscle specialists'
)

pediatrics = Department.create!(
  name: 'Pediatrics',
  description: 'Children health specialists'
)

puts "Creating doctors..."
doctor1_user = User.create!(
  email: 'doctor1@hospital.com',
  password: 'doctor123',
  name: 'Dr. Ahmet Yılmaz',
  role: 'doctor'
)

doctor1 = Doctor.create!(
  user: doctor1_user,
  department: cardiology,
  specialization: 'Interventional Cardiology'
)

doctor2_user = User.create!(
  email: 'doctor2@hospital.com',
  password: 'doctor123',
  name: 'Dr. Ayşe Demir',
  role: 'doctor'
)

doctor2 = Doctor.create!(
  user: doctor2_user,
  department: neurology,
  specialization: 'Clinical Neurology'
)

doctor3_user = User.create!(
  email: 'doctor3@hospital.com',
  password: 'doctor123',
  name: 'Dr. Mehmet Kaya',
  role: 'doctor'
)

doctor3 = Doctor.create!(
  user: doctor3_user,
  department: orthopedics,
  specialization: 'Sports Medicine'
)

puts "Creating demo patient..."
patient1_user = User.create!(
  email: 'patient1@hospital.com',
  password: 'patient123',
  name: 'Ali Veli',
  role: 'patient'
)

patient1 = Patient.create!(
  user: patient1_user,
  phone: '+90 555 123 4567',
  date_of_birth: Date.new(1990, 5, 15)
)

puts "Creating appointment slots..."
# Create slots for next 7 days
7.times do |day|
  date = (Date.today + day.days)
  
  # Morning slots (9:00 - 12:00)
  [9, 10, 11].each do |hour|
    AppointmentSlot.create!(
      doctor: doctor1,
      start_time: date.to_time.change(hour: hour),
      end_time: date.to_time.change(hour: hour + 1)
    )
    
    AppointmentSlot.create!(
      doctor: doctor2,
      start_time: date.to_time.change(hour: hour),
      end_time: date.to_time.change(hour: hour + 1)
    )
  end
  
  # Afternoon slots (14:00 - 17:00)
  [14, 15, 16].each do |hour|
    AppointmentSlot.create!(
      doctor: doctor1,
      start_time: date.to_time.change(hour: hour),
      end_time: date.to_time.change(hour: hour + 1)
    )
    
    AppointmentSlot.create!(
      doctor: doctor3,
      start_time: date.to_time.change(hour: hour),
      end_time: date.to_time.change(hour: hour + 1)
    )
  end
end

puts "Creating sample appointment..."
slot = AppointmentSlot.where(doctor: doctor1).first
Appointment.create!(
  patient: patient1,
  doctor: doctor1,
  appointment_slot: slot,
  status: 'confirmed'
)

puts "Seed data created successfully!"
puts "Admin: admin@hospital.com / admin123"
puts "Doctor: doctor1@hospital.com / doctor123"
puts "Patient: patient1@hospital.com / patient123"
