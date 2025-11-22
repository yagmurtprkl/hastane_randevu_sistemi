class CreateDoctors < ActiveRecord::Migration[8.0]
  def change
    create_table :doctors do |t|
      t.references :user, null: false, foreign_key: true
      t.references :department, null: false, foreign_key: true
      t.string :specialization, null: false

      t.timestamps
    end
    
    add_index :doctors, :user_id, unique: true
  end
end
