// Main JavaScript file for InspoSphere frontend

// API base URL
const API_BASE_URL = '/api';

// Utility function for making API requests
async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const config = { ...defaultOptions, ...options };

    try {
        const response = await fetch(url, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }
        
        return data;
    } catch (error) {
        console.error('API Request Error:', error);
        throw error;
    }
}

// Authentication utilities
function getAuthToken() {
    return localStorage.getItem('authToken');
}

function setAuthToken(token) {
    localStorage.setItem('authToken', token);
}

function removeAuthToken() {
    localStorage.removeItem('authToken');
}

function isAuthenticated() {
    return !!getAuthToken();
}

// Add authentication header to requests if token exists
function getAuthHeaders() {
    const token = getAuthToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
}

// Navigation functions
function navigateTo(path) {
    window.location.href = path;
}

// Check authentication status on page load
document.addEventListener('DOMContentLoaded', function() {
    // Update navigation based on authentication status
    updateNavigation();
});

function updateNavigation() {
    const navMenu = document.querySelector('.nav-menu');
    if (!navMenu) return;

    if (isAuthenticated()) {
        // User is logged in - show logout option
        const loginLink = navMenu.querySelector('a[href="/login"]');
        if (loginLink) {
            loginLink.textContent = 'Logout';
            loginLink.onclick = function(e) {
                e.preventDefault();
                logout();
            };
        }
    }
}

// Logout function
function logout() {
    removeAuthToken();
    navigateTo('/');
}

// Show/hide loading indicator
function showLoading(element) {
    if (element) {
        element.innerHTML = '<div class="loading">Loading...</div>';
    }
}

function hideLoading(element) {
    if (element) {
        const loadingEl = element.querySelector('.loading');
        if (loadingEl) {
            loadingEl.remove();
        }
    }
}

// Display error messages
function showError(message, container) {
    const errorEl = document.createElement('div');
    errorEl.className = 'error-message';
    errorEl.textContent = message;
    
    if (container) {
        container.appendChild(errorEl);
        setTimeout(() => {
            errorEl.remove();
        }, 5000);
    } else {
        alert(message);
    }
}

// Display success messages
function showSuccess(message, container) {
    const successEl = document.createElement('div');
    successEl.className = 'success-message';
    successEl.textContent = message;
    
    if (container) {
        container.appendChild(successEl);
        setTimeout(() => {
            successEl.remove();
        }, 3000);
    }
}

console.log('InspoSphere frontend loaded successfully!');