class CreateAppointments < ActiveRecord::Migration[8.0]
  def change
    create_table :appointments do |t|
      t.references :patient, null: false, foreign_key: true
      t.references :doctor, null: false, foreign_key: true
      t.references :appointment_slot, null: false, foreign_key: true
      t.integer :status, default: 0, null: false
      t.text :notes

      t.timestamps
    end
    
    add_index :appointments, :appointment_slot_id, unique: true
  end
end
