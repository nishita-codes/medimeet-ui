const API_BASE_URL = "https://medimeet-backend-u3c0.onrender.com";

export const api = {
  auth: {
    login: async (email: string, password: string) => {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) throw new Error("Login failed");
      return response.json();
    },
  },

  patients: {
    create: async (data: any, token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/patients`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create patient");
      return response.json();
    },
    getAll: async (token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/patients`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch patients");
      return response.json();
    },
    getById: async (id: number, token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/patients/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch patient");
      return response.json();
    },
    update: async (id: number, data: any, token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/patients/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to update patient");
      return response.json();
    },
  },

  doctors: {
    getAll: async (token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/doctors`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch doctors");
      return response.json();
    },
    getById: async (id: number, token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/doctors/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch doctor");
      return response.json();
    },
    getBySpecialization: async (specialization: string, token: string) => {
      const response = await fetch(
        `${API_BASE_URL}/api/doctors/specialization/${specialization}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!response.ok) throw new Error("Failed to fetch doctors");
      return response.json();
    },
    create: async (data: any, token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/doctors`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create doctor");
      return response.json();
    },
  },

  appointments: {
    create: async (data: any, token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create appointment");
      return response.json();
    },
    getByPatient: async (patientId: number, token: string) => {
      const response = await fetch(
        `${API_BASE_URL}/api/appointments/patient/${patientId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!response.ok) throw new Error("Failed to fetch appointments");
      return response.json();
    },
    getByDoctor: async (doctorId: number, token: string) => {
      const response = await fetch(
        `${API_BASE_URL}/api/appointments/doctor/${doctorId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!response.ok) throw new Error("Failed to fetch appointments");
      return response.json();
    },
    getAll: async (token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/appointments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch appointments");
      return response.json();
    },
    updateStatus: async (id: number, status: string, token: string) => {
      const response = await fetch(
        `${API_BASE_URL}/api/appointments/${id}/status/${status}`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!response.ok) throw new Error("Failed to update appointment");
      return response.json();
    },
  },

  admins: {
    getAll: async (token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/admins`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed to fetch admins");
      return response.json();
    },
    create: async (data: any, token: string) => {
      const response = await fetch(`${API_BASE_URL}/api/admins`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create admin");
      return response.json();
    },
  },
};
