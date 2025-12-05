export interface TestUser {
  email: string;
  password: string;
  role: string;
}

export const TestUsers = {
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@healthcare.com',
    password: process.env.ADMIN_PASSWORD || 'SecureAdminPass123!',
    role: 'admin'
  },
  doctor: {
    email: process.env.DOCTOR_EMAIL || 'doctor@healthcare.com',
    password: process.env.DOCTOR_PASSWORD || 'SecureDoctorPass123!',
    role: 'doctor'
  },
  patient: {
    email: process.env.PATIENT_EMAIL || 'patient@healthcare.com',
    password: process.env.PATIENT_PASSWORD || 'SecurePatientPass123!',
    role: 'patient'
  }
};