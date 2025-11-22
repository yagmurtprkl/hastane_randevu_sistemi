# Hospital Appointment System - Demo Script (Turkish)

## Tam Demo Senaryosu

### 00:00 - 00:05
**Narration:** Merhaba! Bugün size Hastane Randevu Yönetim Sistemini tanıtacağım.

### 00:05 - 00:15
**Narration:** Öncelikle yeni bir hasta kaydı oluşturuyorum. Adım "Demo Kullanıcı", email ve şifre bilgilerimi giriyorum.

**Actions:**
- Navigate to register page
- Fill in name: "Demo Kullanıcı"
- Fill in email: "demo@example.com"
- Fill in password
- Click register button

### 00:15 - 00:25
**Narration:** Kayıt başarılı! Şimdi giriş yapıyorum ve hasta paneline yönlendiriliyorum.

**Actions:**
- Automatically logged in after registration
- View patient dashboard

### 00:25 - 00:35
**Narration:** Randevu almak için önce bir bölüm seçiyorum. Kardiyoloji bölümünü seçelim.

**Actions:**
- Click "Book Appointment"
- Select department: Cardiology

### 00:35 - 00:45
**Narration:** Şimdi bu bölümdeki doktorları görüyorum. Dr. Ahmet Yılmaz'ı seçiyorum.

**Actions:**
- Select doctor: Dr. Ahmet Yılmaz

### 00:45 - 00:55
**Narration:** Müsait randevu saatlerini görüyorum. Uygun bir saat seçip randevumu oluşturuyorum.

**Actions:**
- View available slots
- Click "Book" on a slot
- See success message

### 00:55 - 01:05
**Narration:** Randevum başarıyla oluşturuldu! Şimdi randevularımı görüntüleyebilirim.

**Actions:**
- Click "My Appointments"
- View appointment list

### 01:05 - 01:15
**Narration:** Çıkış yapıyorum ve şimdi doktor olarak giriş yapacağım.

**Actions:**
- Click logout
- Login as doctor (doctor1@hospital.com)

### 01:15 - 01:25
**Narration:** Doktor panelinde hastalarımın randevularını görüyorum. Az önce oluşturulan randevuyu onaylıyorum.

**Actions:**
- View appointments
- Click "Confirm" on pending appointment

### 01:25 - 01:35
**Narration:** Randevuyu tamamlandı olarak işaretliyorum. Doktorlar randevu durumlarını kolayca yönetebilir.

**Actions:**
- Click "Complete" on confirmed appointment

### 01:35 - 01:45
**Narration:** Şimdi çıkış yapıp admin olarak giriş yapıyorum.

**Actions:**
- Logout
- Login as admin (admin@hospital.com)

### 01:45 - 01:55
**Narration:** Admin panelinde yeni bir bölüm oluşturuyorum. "Dermatoloji" bölümünü ekleyelim.

**Actions:**
- Go to Departments
- Fill in department name: "Dermatoloji"
- Fill in description: "Cilt hastalıkları uzmanları"
- Click "Create Department"

### 01:55 - 02:05
**Narration:** Şimdi bu bölüm için yeni bir doktor ekliyorum.

**Actions:**
- Go to Doctors
- Fill in doctor details
- Select Dermatoloji department
- Click "Create Doctor"

### 02:05 - 02:10
**Narration:** Harika! Sistem tam olarak çalışıyor. Hastane randevu yönetimi artık çok kolay!

**Actions:**
- View created doctor in list
- End demo

---

## Özellikler

✅ Hasta kaydı ve girişi  
✅ Bölüm ve doktor seçimi  
✅ Müsait randevu saatlerini görüntüleme  
✅ Randevu oluşturma  
✅ Randevu iptal etme  
✅ Doktor randevu yönetimi  
✅ Admin bölüm ve doktor yönetimi  
✅ Çift rezervasyon önleme  
✅ Rol tabanlı yetkilendirme  

## Teknik Detaylar

**Backend:** Ruby on Rails 8 + PostgreSQL  
**Frontend:** React + TypeScript + Vite  
**Authentication:** JWT  
**Testing:** Cypress E2E  
