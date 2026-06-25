const API_BASE_URL = '/api';

function getHeaders(includeAuth = true): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (includeAuth) {
    const token = localStorage.getItem('balaji_admin_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return headers;
}

async function handleResponse(response: Response) {
  if (!response.ok) {
    let errorMessage = 'An error occurred on the server';
    try {
      const errData = await response.json();
      errorMessage = errData.message || errorMessage;
    } catch (e) {
      // JSON parsing failed
    }
    throw new Error(errorMessage);
  }
  
  if (response.status === 204) {
    return null;
  }
  
  return response.json();
}

export const apiService = {
  // Authentication APIs
  auth: {
    async login(email: string, password: string) {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: getHeaders(false),
        body: JSON.stringify({ email, password }),
      });
      const data = await handleResponse(res);
      if (data.token) {
        localStorage.setItem('balaji_admin_token', data.token);
        localStorage.setItem('balaji_admin_user', JSON.stringify(data.user));
      }
      return data;
    },
    
    async getMe() {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    },
    
    logout() {
      localStorage.removeItem('balaji_admin_token');
      localStorage.removeItem('balaji_admin_user');
    },
    
    isAuthenticated(): boolean {
      return !!localStorage.getItem('balaji_admin_token');
    },
    
    getCurrentUser() {
      const userStr = localStorage.getItem('balaji_admin_user');
      if (userStr) {
        try {
          return JSON.parse(userStr);
        } catch (e) {
          return null;
        }
      }
      return null;
    }
  },

  // CMS Content Management APIs
  cms: {
    async fetchCmsData() {
      const res = await fetch(`${API_BASE_URL}/cms`, {
        method: 'GET',
        headers: getHeaders(false),
      });
      return handleResponse(res);
    },
    
    async updateHome(data: any) {
      const res = await fetch(`${API_BASE_URL}/cms/home`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async updateAbout(data: any) {
      const res = await fetch(`${API_BASE_URL}/cms/about`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async updateContact(data: any) {
      const res = await fetch(`${API_BASE_URL}/cms/contact`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    }
  },

  // Gallery CRUD APIs
  gallery: {
    async fetchAll() {
      const res = await fetch(`${API_BASE_URL}/gallery`, {
        method: 'GET',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    },
    
    async create(data: any) {
      const res = await fetch(`${API_BASE_URL}/gallery`, {
        method: 'POST',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async update(id: string, data: any) {
      const res = await fetch(`${API_BASE_URL}/gallery/${id}`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async delete(id: string) {
      const res = await fetch(`${API_BASE_URL}/gallery/${id}`, {
        method: 'DELETE',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    }
  },

  // Services CRUD APIs
  services: {
    async fetchAll() {
      const res = await fetch(`${API_BASE_URL}/services`, {
        method: 'GET',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    },
    
    async create(data: any) {
      const res = await fetch(`${API_BASE_URL}/services`, {
        method: 'POST',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async update(id: string, data: any) {
      const res = await fetch(`${API_BASE_URL}/services/${id}`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async delete(id: string) {
      const res = await fetch(`${API_BASE_URL}/services/${id}`, {
        method: 'DELETE',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    }
  },

  // Sourcing Team CRUD APIs
  team: {
    async fetchAll() {
      const res = await fetch(`${API_BASE_URL}/team`, {
        method: 'GET',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    },
    
    async create(data: any) {
      const res = await fetch(`${API_BASE_URL}/team`, {
        method: 'POST',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async update(id: string, data: any) {
      const res = await fetch(`${API_BASE_URL}/team/${id}`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async delete(id: string) {
      const res = await fetch(`${API_BASE_URL}/team/${id}`, {
        method: 'DELETE',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    }
  },

  // Testimonials CRUD APIs
  testimonials: {
    async fetchAll() {
      const res = await fetch(`${API_BASE_URL}/testimonials`, {
        method: 'GET',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    },
    
    async create(data: any) {
      const res = await fetch(`${API_BASE_URL}/testimonials`, {
        method: 'POST',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async update(id: string, data: any) {
      const res = await fetch(`${API_BASE_URL}/testimonials/${id}`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async delete(id: string) {
      const res = await fetch(`${API_BASE_URL}/testimonials/${id}`, {
        method: 'DELETE',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    }
  },

  // Enquiries Sourcing APIs
  enquiries: {
    async submit(data: any) {
      const res = await fetch(`${API_BASE_URL}/enquiries`, {
        method: 'POST',
        headers: getHeaders(false),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async fetchAll() {
      const res = await fetch(`${API_BASE_URL}/enquiries`, {
        method: 'GET',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    },
    
    async updateStatus(id: string, status: string) {
      const res = await fetch(`${API_BASE_URL}/enquiries/${id}/status`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify({ status }),
      });
      return handleResponse(res);
    },
    
    async delete(id: string) {
      const res = await fetch(`${API_BASE_URL}/enquiries/${id}`, {
        method: 'DELETE',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    }
  },

  // Admin User Permissions CRUD APIs
  users: {
    async fetchAll() {
      const res = await fetch(`${API_BASE_URL}/users`, {
        method: 'GET',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    },
    
    async create(data: any) {
      const res = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async update(id: string, data: any) {
      const res = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    },
    
    async delete(id: string) {
      const res = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: 'DELETE',
        headers: getHeaders(true),
      });
      return handleResponse(res);
    }
  },

  // General Global Settings APIs
  settings: {
    async fetch() {
      const res = await fetch(`${API_BASE_URL}/settings`, {
        method: 'GET',
        headers: getHeaders(false),
      });
      return handleResponse(res);
    },

    async update(data: any) {
      const res = await fetch(`${API_BASE_URL}/settings/update`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify(data),
      });
      return handleResponse(res);
    }
  }
};
