// Logout functionality
document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Logout button clicked');
            
            // Clear user data from storage
            localStorage.removeItem('user');
            sessionStorage.removeItem('userToken');
            
            // Redirect to login page
            window.location.href = 'index.html';
        });
    }
});