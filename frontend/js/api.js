/**
 * js/api.js - API Client for ACT Library
 * Handles all communication with the backend REST API.
 */

function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

const API_BASE = '/api';
const API_ENDPOINTS = {
    auth: `${API_BASE}/auth`,
    books: `${API_BASE}/books`,
    members: `${API_BASE}/members`,
    loans: `${API_BASE}/loans`
};

// Get JWT token from localStorage
function getToken() {
    return localStorage.getItem('token');
}

// Make an API request
async function apiRequest(method, endpoint, data = null, requiresAuth = false) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (requiresAuth) {
        const token = getToken();
        if (!token) {
            throw new Error('Authentication required. Please log in.');
        }
        options.headers['Authorization'] = `Bearer ${token}`;
    }

    if (data && method !== 'GET') {
        options.body = JSON.stringify(data);
    }

    // For GET requests with query parameters, append to URL
    let url = endpoint;
    if (data && method === 'GET' && data.params) {
        const query = new URLSearchParams(data.params).toString();
        if (query) url += `?${query}`;
    }

    const response = await fetch(url, options);
    const result = await response.json();

    if (!response.ok) {
        const error = new Error(result.message || 'An error occurred');
        error.status = response.status;
        error.data = result;
        throw error;
    }

    return result;
}

// Auth API
const authAPI = {
    register: (userData) => apiRequest('POST', `${API_ENDPOINTS.auth}/register`, userData, false),
    login: (credentials) => apiRequest('POST', `${API_ENDPOINTS.auth}/login`, credentials, false),
    me: () => apiRequest('GET', `${API_ENDPOINTS.auth}/me`, null, true)
};

// Books API
const booksAPI = {
    getAll: (search = '') => apiRequest('GET', `${API_ENDPOINTS.books}?search=${encodeURIComponent(search)}`, null, false),
    getById: (id) => apiRequest('GET', `${API_ENDPOINTS.books}/${id}`, null, false),
    create: (book) => apiRequest('POST', API_ENDPOINTS.books, book, true),
    update: (id, book) => apiRequest('PUT', `${API_ENDPOINTS.books}/${id}`, book, true),
    delete: (id) => apiRequest('DELETE', `${API_ENDPOINTS.books}/${id}`, null, true)
};

// Members API
const membersAPI = {
    getAll: (search = '') => apiRequest('GET', `${API_ENDPOINTS.members}?search=${encodeURIComponent(search)}`, null, false),
    getById: (id) => apiRequest('GET', `${API_ENDPOINTS.members}/${id}`, null, false),
    create: (member) => apiRequest('POST', API_ENDPOINTS.members, member, true),
    update: (id, member) => apiRequest('PUT', `${API_ENDPOINTS.members}/${id}`, member, true),
    delete: (id) => apiRequest('DELETE', `${API_ENDPOINTS.members}/${id}`, null, true)
};

// Loans API
const loansAPI = {
    getAll: () => apiRequest('GET', API_ENDPOINTS.loans, null, false),
    getOverdue: () => apiRequest('GET', `${API_ENDPOINTS.loans}/overdue`, null, false),
    getStats: () => apiRequest('GET', `${API_ENDPOINTS.loans}/stats`, null, false),
    create: (loan) => apiRequest('POST', API_ENDPOINTS.loans, loan, true),
    returnBook: (id) => apiRequest('PUT', `${API_ENDPOINTS.loans}/${id}/return`, null, true)
};
