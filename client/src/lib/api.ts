import { apiRequest } from "@/lib/queryClient";

export const formApi = {
  getAll: () => apiRequest("/api/forms"),
  getById: (id: string) => apiRequest(`/api/forms/${id}`),
  getByType: (type: string) => apiRequest(`/api/forms/type/${type}`),
  create: (data: any) => apiRequest("/api/forms", { method: "POST", body: data }),
  update: (id: string, data: any) => apiRequest(`/api/forms/${id}`, { method: "PUT", body: data }),
  delete: (id: string) => apiRequest(`/api/forms/${id}`, { method: "DELETE" }),
  submitResponse: (id: string, data: any) => apiRequest(`/api/forms/${id}/responses`, { method: "POST", body: data }),
  getResponses: (id: string) => apiRequest(`/api/forms/${id}/responses`),
  getAllResponses: () => apiRequest("/api/responses"),
};

export const webinarApi = {
  getAll: async () => {
    const response = await apiRequest("/api/webinars");
    return response.json();
  },
  getById: (id: string) => apiRequest(`/api/webinars/${id}`),
  create: (data: any) => apiRequest("/api/webinars", { method: "POST", body: data }),
  update: (id: string, data: any) => apiRequest(`/api/webinars/${id}`, { method: "PUT", body: data }),
  delete: (id: string) => apiRequest(`/api/webinars/${id}`, { method: "DELETE" }),
  register: (id: string, data: any) => apiRequest(`/api/webinars/${id}/register`, { method: "POST", body: data }),
  getRegistrations: (id: string) => apiRequest(`/api/webinars/${id}/registrations`),
  getAllRegistrations: () => apiRequest("/api/registrations"),
};

export const contactApi = {
  submit: (data: any) => apiRequest("/api/contact", { method: "POST", body: data }),
  getAll: () => apiRequest("/api/contact"),
  markResponded: (id: string) => apiRequest(`/api/contact/${id}/responded`, { method: "PATCH" }),
};

export const servicesApi = {
  getAll: async () => {
    const response = await apiRequest("/api/services");
    return response.json();
  },
  getById: (id: string) => apiRequest(`/api/services/${id}`),
  create: (data: any) => apiRequest("/api/services", { method: "POST", body: data }),
  update: (id: string, data: any) => apiRequest(`/api/services/${id}`, { method: "PUT", body: data }),
  delete: (id: string) => apiRequest(`/api/services/${id}`, { method: "DELETE" }),
};
