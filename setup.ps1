# Hospital Appointment System - Startup Script

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Hospital Appointment System Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Backend setup
Write-Host "`n[1/5] Setting up Rails backend..." -ForegroundColor Yellow
Set-Location backend

Write-Host "Installing Ruby gems..." -ForegroundColor Gray
bundle install

Write-Host "Creating database..." -ForegroundColor Gray
bundle exec rails db:create

Write-Host "Running migrations..." -ForegroundColor Gray
bundle exec rails db:migrate

Write-Host "Seeding database..." -ForegroundColor Gray
bundle exec rails db:seed

Write-Host "✓ Backend setup complete!" -ForegroundColor Green

# Frontend setup
Write-Host "`n[2/5] Setting up React frontend..." -ForegroundColor Yellow
Set-Location ../frontend

Write-Host "Installing npm packages..." -ForegroundColor Gray
npm install

Write-Host "✓ Frontend setup complete!" -ForegroundColor Green

# Return to root
Set-Location ..

Write-Host "`n[3/5] Setup complete!" -ForegroundColor Green
Write-Host "`nTo start the application:" -ForegroundColor Cyan
Write-Host "  1. Start Rails API:  cd backend && bundle exec rails server" -ForegroundColor White
Write-Host "  2. Start React app:  cd frontend && npm run dev" -ForegroundColor White
Write-Host "`nDefault credentials:" -ForegroundColor Cyan
Write-Host "  Admin:   admin@hospital.com / admin123" -ForegroundColor White
Write-Host "  Doctor:  doctor1@hospital.com / doctor123" -ForegroundColor White
Write-Host "  Patient: patient1@hospital.com / patient123" -ForegroundColor White
