class CreateAppointmentSlots < ActiveRecord::Migration[8.0]
  def change
    create_table :appointment_slots do |t|
      t.references :doctor, null: false, foreign_key: true
      t.datetime :start_time, null: false
      t.datetime :end_time, null: false

      t.timestamps
    end
    
    add_index :appointment_slots, [:doctor_id, :start_time]
  end
end
