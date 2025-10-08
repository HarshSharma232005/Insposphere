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
        
        // For now, set followers/following to 0 since we don't have a follow system yet
        // In a real app, you would fetch these from a followers/following API endpoint
        profileData.stats.followersCount = 0;
        profileData.stats.followingCount = 0;
        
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
            <div class="board-card-image" style="${board.coverImage ? '' : `background: linear-gradient(135deg, ${getRandomGradient()});`}">
                ${board.coverImage ? 
                    `<img src="${board.coverImage}" alt="${escapeHtml(board.title)}" style="width: 100%; height: 200px; object-fit: cover;">` :
                    getBoardIcon(board.title)
                }
            </div>
            <div class="board-card-content">
                <h3>${escapeHtml(board.title)}</h3>
                <p>${escapeHtml(board.description || 'No description')}</p>
                <div class="board-meta" style="display: flex; justify-content: space-between; align-items: center; margin-top: 12px;">
                    <span style="font-size: 14px; color: #627d98;">${board.pins?.length || 0} pins</span>
                    ${board.dueDate ? `<span style="font-size: 12px; color: #ff6b6b;">Due: ${formatDate(board.dueDate)}</span>` : ''}
                    ${board.privacy === 'private' ? `<span style="font-size: 12px; color: #627d98;">🔒 Private</span>` : ''}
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

// Interactive functions for user actions
function viewBoard(boardId) {
    window.location.href = `board-detail.html?id=${boardId}`;
}

async function createBoard() {
    showCreateBoardModal();
}

function showCreateBoardModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Create New Board</h2>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <form id="createBoardForm" class="create-board-form">
                <div class="form-group">
                    <label for="boardName">Board Name</label>
                    <input type="text" id="boardName" placeholder="e.g., My Favorite Places" required>
                </div>
                
                <div class="form-group">
                    <label for="boardDescription">Description (optional)</label>
                    <textarea id="boardDescription" placeholder="What's this board about?" rows="3"></textarea>
                </div>
                
                <div class="form-group">
                    <label for="boardImage">Board Cover Image (optional)</label>
                    <div class="image-upload-area" onclick="document.getElementById('boardImageInput').click()">
                        <div class="upload-placeholder" id="uploadPlaceholder">
                            <i class="upload-icon">📷</i>
                            <p>Click to upload cover image</p>
                        </div>
                        <img id="imagePreview" style="display: none; width: 100%; height: 200px; object-fit: cover; border-radius: 12px;">
                    </div>
                    <input type="file" id="boardImageInput" accept="image/*" style="display: none;" onchange="previewImage(this)">
                </div>
                
                <div class="form-group">
                    <label for="boardPrivacy">Privacy</label>
                    <select id="boardPrivacy">
                        <option value="public">Public - Anyone can see this board</option>
                        <option value="private">Private - Only you can see this board</option>
                    </select>
                </div>
                
                <div class="modal-actions">
                    <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Create Board</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle form submission
    document.getElementById('createBoardForm').addEventListener('submit', handleCreateBoard);
    
    // Show modal with animation
    setTimeout(() => modal.classList.add('active'), 10);
}

function previewImage(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('imagePreview');
            const placeholder = document.getElementById('uploadPlaceholder');
            
            preview.src = e.target.result;
            preview.style.display = 'block';
            placeholder.style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
}

async function handleCreateBoard(e) {
    e.preventDefault();
    
    const title = document.getElementById('boardName').value;
    const description = document.getElementById('boardDescription').value;
    const privacy = document.getElementById('boardPrivacy').value;
    const imageFile = document.getElementById('boardImageInput').files[0];
    
    if (!title.trim()) {
        showToast('Please enter a board name', 'error');
        return;
    }
    
    try {
        const token = localStorage.getItem('token');
        
        // For now, we'll use a placeholder image URL if an image is selected
        let imageUrl = '';
        if (imageFile) {
            // In a real app, you'd upload the image to a server
            // For demo purposes, we'll use a placeholder
            imageUrl = `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000)}?w=400&h=300&fit=crop`;
        }
        
        const boardData = { 
            title: title.trim(), 
            description: description.trim(),
            privacy: privacy,
            coverImage: imageUrl
        };
        
        const response = await fetch('http://localhost:3002/api/boards', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(boardData)
        });
        
        if (response.ok) {
            closeModal();
            showToast('Board created successfully!', 'success');
            
            // Refresh data and UI
            await Promise.all([
                loadUserBoards(),
                loadUserStats()
            ]);
            updateProfileUI();
            
        } else {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to create board');
        }
    } catch (error) {
        console.error('Error creating board:', error);
        showToast('Error creating board. Please try again.', 'error');
    }
}

async function uploadPin() {
    showCreatePinModal();
}

function showCreatePinModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Create New Pin</h2>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <form id="createPinForm" class="create-pin-form">
                <div class="form-group">
                    <label for="pinImage">Pin Image *</label>
                    <div class="image-upload-area" onclick="document.getElementById('pinImageInput').click()">
                        <div class="upload-placeholder" id="pinUploadPlaceholder">
                            <i class="upload-icon">📷</i>
                            <p>Click to upload pin image</p>
                            <small>Recommended: Vertical images work best</small>
                        </div>
                        <img id="pinImagePreview" style="display: none; width: 100%; height: 300px; object-fit: cover; border-radius: 12px;">
                    </div>
                    <input type="file" id="pinImageInput" accept="image/*" style="display: none;" onchange="previewPinImage(this)" required>
                </div>
                
                <div class="form-group">
                    <label for="pinTitle">Pin Title *</label>
                    <input type="text" id="pinTitle" placeholder="Add a title for your pin" required>
                </div>
                
                <div class="form-group">
                    <label for="pinDescription">Description (optional)</label>
                    <textarea id="pinDescription" placeholder="Tell everyone what your pin is about" rows="3"></textarea>
                </div>
                
                <div class="form-group">
                    <label for="pinBoard">Choose Board</label>
                    <select id="pinBoard" required>
                        <option value="">Select a board...</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="pinTags">Tags (optional)</label>
                    <input type="text" id="pinTags" placeholder="Enter tags separated by commas (e.g., design, inspiration, art)">
                </div>
                
                <div class="modal-actions">
                    <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Create Pin</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Load user boards for selection
    loadBoardsForPinSelection();
    
    // Handle form submission
    document.getElementById('createPinForm').addEventListener('submit', handleCreatePin);
    
    // Show modal with animation
    setTimeout(() => modal.classList.add('active'), 10);
}

function previewPinImage(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('pinImagePreview');
            const placeholder = document.getElementById('pinUploadPlaceholder');
            
            preview.src = e.target.result;
            preview.style.display = 'block';
            placeholder.style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
}

async function loadBoardsForPinSelection() {
    const select = document.getElementById('pinBoard');
    if (!select) return;
    
    // Clear existing options except the first one
    select.innerHTML = '<option value="">Select a board...</option>';
    
    // Add boards from profileData
    profileData.boards.forEach(board => {
        const option = document.createElement('option');
        option.value = board._id;
        option.textContent = board.title;
        select.appendChild(option);
    });
}

async function handleCreatePin(e) {
    e.preventDefault();
    
    const title = document.getElementById('pinTitle').value;
    const description = document.getElementById('pinDescription').value;
    const boardId = document.getElementById('pinBoard').value;
    const tags = document.getElementById('pinTags').value;
    const imageFile = document.getElementById('pinImageInput').files[0];
    
    if (!title.trim()) {
        showToast('Please enter a pin title', 'error');
        return;
    }
    
    if (!boardId) {
        showToast('Please select a board for your pin', 'error');
        return;
    }
    
    if (!imageFile) {
        showToast('Please select an image for your pin', 'error');
        return;
    }
    
    try {
        const token = localStorage.getItem('token');
        
        // For demo purposes, use a placeholder image URL
        const imageUrl = `https://images.unsplash.com/photo-${Date.now()}?w=300&h=400&fit=crop`;
        
        const tagsArray = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];
        
        const pinData = {
            title: title.trim(),
            description: description.trim(),
            imageUrl: imageUrl,
            tags: tagsArray,
            credibilityScore: Math.floor(Math.random() * 40) + 60 // Random score between 60-100
        };
        
        const response = await fetch(`http://localhost:3002/api/pins/boards/${boardId}/pins`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(pinData)
        });
        
        if (response.ok) {
            closeModal();
            showToast('Pin created successfully!', 'success');
            
            // Refresh data and UI
            await Promise.all([
                loadUserPins(),
                loadUserStats()
            ]);
            updateProfileUI();
            
        } else {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to create pin');
        }
    } catch (error) {
        console.error('Error creating pin:', error);
        showToast('Error creating pin. Please try again.', 'error');
    }
}

// Real-time refresh functionality
function setupRealTimeRefresh() {
    // Refresh profile data every 30 seconds for real-time updates
    setInterval(async () => {
        if (!profileData.isLoading) {
            try {
                await Promise.all([
                    loadUserStats(),
                    loadUserBoards(),
                    loadUserPins()
                ]);
                
                // Update stats with smooth animations
                animateCountUp('profileBoardsCount', profileData.stats.boardsCount);
                animateCountUp('profilePinsCount', profileData.stats.pinsCount);
                
            } catch (error) {
                console.error('Error refreshing profile data:', error);
            }
        }
    }, 30000);
}

// Initialize profile page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('profile.html')) {
        initializeProfilePage();
        setupRealTimeRefresh();
    }
});

// Additional functions for HTML compatibility
function showTab(tabName) {
    // Hide all tab content
    document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
    document.querySelectorAll('.profile-tab').forEach(tab => tab.classList.remove('active'));
    
    // Show selected tab with animation
    const targetContent = document.getElementById(tabName + 'Content');
    const targetTab = document.getElementById(tabName + 'Tab');
    
    if (targetContent && targetTab) {
        targetContent.style.display = 'block';
        targetContent.style.animation = 'slideInUp 0.3s ease';
        targetTab.classList.add('active');
    }
    
    // Load content based on tab
    if (tabName === 'boards') {
        renderUserBoards();
    } else if (tabName === 'pins') {
        renderUserPins();
    } else if (tabName === 'activity') {
        renderActivityFeed();
    }
}

function editProfile() {
    showTab('settings');
}

function saveProfile() {
    const name = document.getElementById('settingsName').value;
    const username = document.getElementById('settingsUsername').value;
    const email = document.getElementById('settingsEmail').value;
    const bio = document.getElementById('settingsBio').value;
    
    // Update profile display with animation
    updateElementWithAnimation('profileNameLarge', name);
    updateElementWithAnimation('profileUsernameLarge', '@' + username);
    
    // Update stored user data
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
    const updatedUser = { ...currentUser, name, username, email, bio };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    profileData.user = updatedUser;
    
    alert('Profile updated successfully!');
}

function changePassword() {
    alert('Change password functionality coming soon!');
}

function downloadData() {
    alert('Download data functionality coming soon!');
}

function deleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
        alert('Account deletion functionality coming soon!');
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear all stored data
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        
        // Clear profile data
        profileData = {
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
        
        // Show logout animation
        document.body.style.opacity = '0.5';
        document.body.style.transition = 'opacity 0.3s ease';
        
        // Redirect after animation
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 300);
    }
}

// Utility functions for modals and notifications
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function showToast(message, type = 'info') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
            <span class="toast-message">${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Show toast with animation
    setTimeout(() => toast.classList.add('active'), 10);
    
    // Auto hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}