// Profile page functionality
function initializeProfilePage() {
    const { isAuthenticated, user } = checkAuthState();
    
    if (!isAuthenticated) {
        window.location.href = 'login.html';
        return;
    }
    
    // Update profile information
    updateProfileInfo(user);
    
    // Initialize tab functionality
    initializeTabs();
    
    // Load user's boards and pins
    loadUserContent();
}

function updateProfileInfo(user) {
    // Update profile header with user info
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    const profileAvatar = document.getElementById('profileAvatar');
    const profileUsername = document.getElementById('profileUsername');
    
    if (profileName) profileName.textContent = user.name || 'User';
    if (profileEmail) profileEmail.textContent = user.email || '';
    if (profileUsername) profileUsername.textContent = user.username || user.email?.split('@')[0] || 'user';
    if (profileAvatar) profileAvatar.textContent = (user.name || 'U').charAt(0).toUpperCase();
    
    // Update settings form
    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) {
        const nameInput = settingsForm.querySelector('input[name="name"]');
        const emailInput = settingsForm.querySelector('input[name="email"]');
        const usernameInput = settingsForm.querySelector('input[name="username"]');
        
        if (nameInput) nameInput.value = user.name || '';
        if (emailInput) emailInput.value = user.email || '';
        if (usernameInput) usernameInput.value = user.username || user.email?.split('@')[0] || '';
    }
}

function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

async function loadUserContent() {
    try {
        // Load user's boards (mock data for now)
        const boardsContainer = document.getElementById('userBoards');
        if (boardsContainer) {
            boardsContainer.innerHTML = `
                <div class="board-grid">
                    <div class="board-card">
                        <div class="board-cover" style="background: linear-gradient(45deg, #ff6b6b, #ffa726);"></div>
                        <h3>My Inspiration</h3>
                        <p>15 pins</p>
                    </div>
                    <div class="board-card">
                        <div class="board-cover" style="background: linear-gradient(45deg, #4ecdc4, #44a08d);"></div>
                        <h3>Home Decor Ideas</h3>
                        <p>23 pins</p>
                    </div>
                    <div class="board-card">
                        <div class="board-cover" style="background: linear-gradient(45deg, #667eea, #764ba2);"></div>
                        <h3>Travel Dreams</h3>
                        <p>31 pins</p>
                    </div>
                </div>
            `;
        }
        
        // Load user's pins (mock data for now)
        const pinsContainer = document.getElementById('userPins');
        if (pinsContainer) {
            pinsContainer.innerHTML = `
                <div class="pins-grid">
                    <div class="pin-card">
                        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=400&fit=crop" alt="Pin" style="width: 100%; border-radius: 12px;">
                        <h4>Beautiful Sunset</h4>
                    </div>
                    <div class="pin-card">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop" alt="Pin" style="width: 100%; border-radius: 12px;">
                        <h4>Ocean View</h4>
                    </div>
                    <div class="pin-card">
                        <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=400&fit=crop" alt="Pin" style="width: 100%; border-radius: 12px;">
                        <h4>Mountain Landscape</h4>
                    </div>
                </div>
            `;
        }
        
        // Load activity feed (mock data for now)
        const activityContainer = document.getElementById('activityFeed');
        if (activityContainer) {
            activityContainer.innerHTML = `
                <div class="activity-list">
                    <div class="activity-item">
                        <div class="activity-icon">📌</div>
                        <div class="activity-content">
                            <p><strong>You</strong> pinned a new item to <strong>My Inspiration</strong></p>
                            <span class="activity-time">2 hours ago</span>
                        </div>
                    </div>
                    <div class="activity-item">
                        <div class="activity-icon">📋</div>
                        <div class="activity-content">
                            <p><strong>You</strong> created a new board <strong>Travel Dreams</strong></p>
                            <span class="activity-time">1 day ago</span>
                        </div>
                    </div>
                    <div class="activity-item">
                        <div class="activity-icon">❤️</div>
                        <div class="activity-content">
                            <p><strong>You</strong> liked a pin in <strong>Home Decor Ideas</strong></p>
                            <span class="activity-time">3 days ago</span>
                        </div>
                    </div>
                </div>
            `;
        }
        
    } catch (error) {
        console.error('Error loading user content:', error);
    }
}

// Handle settings form submission
function initializeSettingsForm() {
    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) {
        settingsForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(settingsForm);
            const updateData = {
                name: formData.get('name'),
                email: formData.get('email'),
                username: formData.get('username')
            };
            
            try {
                // Mock API call - replace with actual API
                console.log('Updating profile:', updateData);
                
                // Update localStorage
                const currentUser = getCurrentUser();
                const updatedUser = { ...currentUser, ...updateData };
                localStorage.setItem('user', JSON.stringify(updatedUser));
                
                // Show success message
                alert('Profile updated successfully!');
                
                // Update UI
                updateProfileInfo(updatedUser);
                
            } catch (error) {
                console.error('Error updating profile:', error);
                alert('Error updating profile. Please try again.');
            }
        });
    }
}

// Initialize profile page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('profile.html')) {
        initializeProfilePage();
        initializeSettingsForm();
    }
});