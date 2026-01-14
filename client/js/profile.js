// Profile page functionality - Enhanced for Instagram-like interactivity
let profileData = {
    user: null,
    boards: [],
    pins: [],
    stats: {
        boardsCount: 0,
        pinsCount: 0,
        followersCount: 0,
        followingCount: 0
    },
    isLoading: false
};

// Initialize profile page with real-time data
async function initializeProfilePage() {
    const { isAuthenticated, user } = checkAuthState();
    
    if (!isAuthenticated) {
        window.location.href = 'login.html';
        return;
    }
    
    profileData.user = user;
    
    // Show loading state
    showLoadingState();
    
    try {
        // Load all user data in parallel for better performance
        await Promise.all([
            loadUserProfile(),
            loadUserStats(),
            loadUserBoards(),
            loadUserPins()
        ]);
        
        // Update UI with loaded data
        updateProfileUI();
        
    } catch (error) {
        console.error('Error initializing profile:', error);
        showErrorState('Failed to load profile data');
    } finally {
        hideLoadingState();
    }
}

// Load user profile data from server
async function loadUserProfile() {
    try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No authentication token');
        
        // Note: Add profile endpoint when available
        // For now, use stored user data
        return profileData.user;
        
    } catch (error) {
        console.error('Error loading user profile:', error);
        throw error;
    }
}

// Load user statistics with real-time updates
async function loadUserStats() {
    try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No authentication token');
        
        // Load boards count
        const boardsResponse = await fetch('http://localhost:3002/api/boards', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!boardsResponse.ok) throw new Error('Failed to fetch boards');
        const boardsData = await boardsResponse.json();
        
        profileData.stats.boardsCount = boardsData.boards ? boardsData.boards.length : 0;
        
        // Load pins count
        const pinsResponse = await fetch('http://localhost:3002/api/pins', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (pinsResponse.ok) {
            const pinsData = await pinsResponse.json();
            profileData.stats.pinsCount = pinsData.pins ? pinsData.pins.length : 0;
        }
        
        // Mock followers/following for now (can be implemented later)
        profileData.stats.followersCount = Math.floor(Math.random() * 500) + 50;
        profileData.stats.followingCount = Math.floor(Math.random() * 200) + 20;
        
    } catch (error) {
        console.error('Error loading user stats:', error);
        // Set default values on error
        profileData.stats = {
            boardsCount: 0,
            pinsCount: 0,
            followersCount: 0,
            followingCount: 0
        };
    }
}

// Load user boards with enhanced data
async function loadUserBoards() {
    try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No authentication token');
        
        const response = await fetch('http://localhost:3002/api/boards', {
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) throw new Error('Failed to fetch boards');
        
        const data = await response.json();
        profileData.boards = data.boards || [];
        
    } catch (error) {
        console.error('Error loading user boards:', error);
        profileData.boards = [];
    }
}

// Load user pins with enhanced data
async function loadUserPins() {
    try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No authentication token');
        
        const response = await fetch('http://localhost:3002/api/pins', {
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            profileData.pins = data.pins || [];
        } else {
            profileData.pins = [];
        }
        
    } catch (error) {
        console.error('Error loading user pins:', error);
        profileData.pins = [];
    }
}

// Update profile UI with real data and Instagram-like animations
function updateProfileUI() {
    const user = profileData.user;
    
    // Update profile header with smooth animations
    updateElementWithAnimation('profileNameLarge', user.name || 'User');
    updateElementWithAnimation('profileUsernameLarge', '@' + (user.username || user.email?.split('@')[0] || 'user'));
    
    // Update avatar with first letter
    const avatar = document.getElementById('profileAvatarLarge');
    if (avatar) {
        avatar.textContent = (user.name || 'U').charAt(0).toUpperCase();
        avatar.style.animation = 'pulse 0.5s ease-in-out';
    }
    
    // Update stats with count-up animation
    animateCountUp('profileBoardsCount', profileData.stats.boardsCount);
    animateCountUp('profilePinsCount', profileData.stats.pinsCount);
    animateCountUp('profileFollowersCount', profileData.stats.followersCount);
    animateCountUp('profileFollowingCount', profileData.stats.followingCount);
    
    // Update settings form
    updateSettingsForm(user);
    
    // Render boards and pins
    renderUserBoards();
    renderUserPins();
    renderActivityFeed();
}

// Animate text updates like Instagram
function updateElementWithAnimation(elementId, text) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.style.opacity = '0.5';
    element.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        element.textContent = text;
        element.style.opacity = '1';
        element.style.transform = 'scale(1)';
        element.style.transition = 'all 0.3s ease';
    }, 150);
}

// Animate number count-up like Instagram
function animateCountUp(elementId, targetValue) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const startValue = parseInt(element.textContent) || 0;
    const duration = 1000;
    const startTime = performance.now();
    
    function updateCount(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOutQuart);
        
        element.textContent = currentValue;
        
        if (progress < 1) {
            requestAnimationFrame(updateCount);
        } else {
            element.textContent = targetValue;
        }
    }
    
    requestAnimationFrame(updateCount);
}

// Render user boards with real data
function renderUserBoards() {
    const boardsContainer = document.querySelector('#boardsContent .boards-grid');
    if (!boardsContainer) return;
    
    if (profileData.boards.length === 0) {
        boardsContainer.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 60px 20px; color: #627d98;">
                <div style="font-size: 48px; margin-bottom: 16px;">📋</div>
                <h3 style="color: #2c3e50; margin-bottom: 8px;">No boards yet</h3>
                <p>Create your first board to get started!</p>
                <button class="btn btn-primary" onclick="createBoard()" style="margin-top: 16px;">+ Create Board</button>
            </div>
        `;
        return;
    }
    
    boardsContainer.innerHTML = profileData.boards.map((board, index) => `
        <div class="board-card" style="animation: slideInUp 0.3s ease ${index * 0.1}s both;">
            <div class="board-card-image" style="background: linear-gradient(135deg, ${getRandomGradient()});">
                ${getBoardIcon(board.title)}
            </div>
            <div class="board-card-content">
                <h3>${escapeHtml(board.title)}</h3>
                <p>${escapeHtml(board.description || 'No description')}</p>
                <div class="board-meta" style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
                    <span style="font-size: 14px; color: #627d98;">${board.pins?.length || 0} pins</span>
                    ${board.dueDate ? `<span style="font-size: 12px; color: #ff6b6b;">Due: ${formatDate(board.dueDate)}</span>` : ''}
                </div>
                <button class="btn btn-primary" onclick="viewBoard('${board._id}')" style="width: 100%; margin-top: 12px;">View Board</button>
            </div>
        </div>
    `).join('');
}

// Render user pins with real data
function renderUserPins() {
    const pinsContainer = document.querySelector('#pinsContent .pins-grid');
    if (!pinsContainer) return;
    
    if (profileData.pins.length === 0) {
        pinsContainer.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 60px 20px; color: #627d98;">
                <div style="font-size: 48px; margin-bottom: 16px;">📌</div>
                <h3 style="color: #2c3e50; margin-bottom: 8px;">No pins yet</h3>
                <p>Save your first pin to get started!</p>
                <button class="btn btn-primary" onclick="uploadPin()" style="margin-top: 16px;">+ Upload Pin</button>
            </div>
        `;
        return;
    }
    
    pinsContainer.innerHTML = profileData.pins.map((pin, index) => `
        <div class="pin-card" style="animation: slideInUp 0.3s ease ${index * 0.1}s both;">
            <img src="${pin.imageUrl || 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300&h=400&fit=crop'}" 
                 alt="${escapeHtml(pin.title)}" 
                 style="width: 100%; border-radius: 12px;"
                 onerror="this.src='https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300&h=400&fit=crop'">
            <div class="pin-card-content">
                <h3>${escapeHtml(pin.title)}</h3>
                <div class="credibility-badge ${getCredibilityClass(pin.credibilityScore)}">${getCredibilityText(pin.credibilityScore)}</div>
                <div class="pin-meta" style="margin-top: 8px; font-size: 14px; color: #627d98;">
                    ${pin.tags ? pin.tags.map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join('') : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Render activity feed with real-time data
function renderActivityFeed() {
    const activityContainer = document.querySelector('#activityContent .activity-feed');
    if (!activityContainer) return;
    
    // Generate activity based on user's boards and pins
    const activities = generateUserActivities();
    
    if (activities.length === 0) {
        activityContainer.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 60px 20px; color: #627d98;">
                <div style="font-size: 48px; margin-bottom: 16px;">⚡</div>
                <h3 style="color: #2c3e50; margin-bottom: 8px;">No recent activity</h3>
                <p>Start creating boards and pins to see your activity here!</p>
            </div>
        `;
        return;
    }
    
    activityContainer.innerHTML = activities.map((activity, index) => `
        <div class="activity-item" style="padding: 16px 0; border-bottom: 1px solid #e3f2fd; animation: slideInRight 0.3s ease ${index * 0.1}s both;">
            <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 40px; height: 40px; border-radius: 50%; background: ${activity.color}; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600;">${activity.icon}</div>
                <div>
                    <p style="margin: 0; color: #2c3e50; font-weight: 500;">${activity.text}</p>
                    <p style="margin: 4px 0 0; font-size: 14px; color: #627d98;">${activity.time}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Generate user activities based on their data
function generateUserActivities() {
    const activities = [];
    const now = new Date();
    
    // Add board creation activities
    profileData.boards.forEach((board, index) => {
        const createdTime = new Date(board.createdAt || now - (index + 1) * 86400000);
        activities.push({
            icon: '📋',
            color: '#4a90e2',
            text: `You created board "${board.title}"`,
            time: getRelativeTime(createdTime),
            timestamp: createdTime
        });
    });
    
    // Add pin activities
    profileData.pins.forEach((pin, index) => {
        const createdTime = new Date(pin.createdAt || now - (index + 2) * 43200000);
        activities.push({
            icon: '📌',
            color: '#74b9ff',
            text: `You added pin "${pin.title}"`,
            time: getRelativeTime(createdTime),
            timestamp: createdTime
        });
    });
    
    // Sort by timestamp (newest first)
    return activities.sort((a, b) => b.timestamp - a.timestamp).slice(0, 10);
}

// Utility functions
function getRandomGradient() {
    const gradients = [
        '#4a90e2 0%, #2980b9 100%',
        '#ff6b6b 0%, #ffa726 100%',
        '#4ecdc4 0%, #44a08d 100%',
        '#667eea 0%, #764ba2 100%',
        '#f093fb 0%, #f5576c 100%',
        '#4facfe 0%, #00f2fe 100%'
    ];
    return gradients[Math.floor(Math.random() * gradients.length)];
}

function getBoardIcon(title) {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('travel')) return '✈️';
    if (lowerTitle.includes('food')) return '🍽️';
    if (lowerTitle.includes('design')) return '🎨';
    if (lowerTitle.includes('fitness')) return '💪';
    if (lowerTitle.includes('home')) return '🏠';
    if (lowerTitle.includes('work') || lowerTitle.includes('project')) return '💼';
    return '📋';
}

function getCredibilityClass(score) {
    if (score >= 80) return 'high';
    if (score >= 50) return 'medium';
    return 'low';
}

function getCredibilityText(score) {
    if (score >= 80) return 'High Credibility';
    if (score >= 50) return 'Medium Credibility';
    return 'Low Credibility';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString();
}

function getRelativeTime(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
}

// Loading and error states
function showLoadingState() {
    profileData.isLoading = true;
    
    // Add loading animations to key elements
    const elements = ['profileNameLarge', 'profileBoardsCount', 'profilePinsCount'];
    elements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.style.opacity = '0.5';
            element.classList.add('loading-shimmer');
        }
    });
}

function hideLoadingState() {
    profileData.isLoading = false;
    
    // Remove loading animations
    document.querySelectorAll('.loading-shimmer').forEach(element => {
        element.classList.remove('loading-shimmer');
        element.style.opacity = '1';
    });
}

function showErrorState(message) {
    console.error(message);
    // Could show toast notification here
}

// Update settings form
function updateSettingsForm(user) {
    const settingsName = document.getElementById('settingsName');
    const settingsUsername = document.getElementById('settingsUsername');
    const settingsEmail = document.getElementById('settingsEmail');
    
    if (settingsName) settingsName.value = user.name || '';
    if (settingsUsername) settingsUsername.value = user.username || user.email?.split('@')[0] || '';
    if (settingsEmail) settingsEmail.value = user.email || '';
}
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