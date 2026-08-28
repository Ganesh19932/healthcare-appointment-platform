# ER Diagram

Entities:

- User
  - id
  - name
  - email
  - password
  - role
  - phone
  - profilePic
  - isVerified
  - createdAt

- DoctorProfile
  - user_id
  - specialization
  - department_id
  - experience
  - fee
  - bio
  - rating
  - qualifications
  - availableSlots

- PatientProfile
  - user_id
  - dob
  - gender
  - bloodGroup
  - address
  - medicalHistory

- Department
  - id
  - name
  - description

- Appointment
  - id
  - patient_id
  - doctor_id
  - date
  - startTime
  - endTime
  - status
  - reason
  - notes
  - fee
  - createdAt

Relationships:

- User 1..1 DoctorProfile
- User 1..1 PatientProfile
- Department 1..* DoctorProfile
- User(patient) 1..* Appointment
- User(doctor) 1..* Appointment
