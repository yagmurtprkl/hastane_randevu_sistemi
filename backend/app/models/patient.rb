class Patient < ApplicationRecord
  belongs_to :user
  has_many :appointments, dependent: :destroy
  
  validates :user_id, uniqueness: true
  validates :phone, format: { with: /\A[\d\s\-\+\(\)]+\z/, allow_blank: true }
  
  delegate :name, :email, to: :user, prefix: true
end
