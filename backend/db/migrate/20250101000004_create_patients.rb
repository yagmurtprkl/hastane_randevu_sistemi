class CreatePatients < ActiveRecord::Migration[8.0]
  def change
    create_table :patients do |t|
      t.references :user, null: false, foreign_key: true
      t.string :phone
      t.date :date_of_birth
      t.text :address

      t.timestamps
    end
    
    add_index :patients, :user_id, unique: true
  end
end
