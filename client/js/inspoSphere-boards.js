// Pinterest-style Boards Page Functionality
console.log('Pinterest boards script loading...');

class PinterestBoards {
    constructor() {
        console.log('PinterestBoards constructor called');
        this.currentView = 'masonry';
        this.isEditingProfile = false;
        this.isSidebarOpen = false;
        
        try {
            this.init();
            console.log('PinterestBoards initialization completed');
        } catch (error) {
            console.error('Error in PinterestBoards constructor:', error);
        }
    }
    
    init() {
        console.log('PinterestBoards init() called');
        try {
            this.setupEventListeners();
            this.loadUserProfile();
            this.setupMasonryLayout();
            this.setupResponsiveDesign();
            console.log('PinterestBoards init() completed successfully');
        } catch (error) {
            console.error('Error in init():', error);
        }
    }
    
    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        try {
            // Profile editing
            const editBtn = document.getElementById('editProfileBtn');
            const saveBtn = document.getElementById('saveProfileBtn');
            const cancelBtn = document.getElementById('cancelEditBtn');
            
            console.log('Profile buttons found:', { editBtn: !!editBtn, saveBtn: !!saveBtn, cancelBtn: !!cancelBtn });
            
            if (editBtn) {
                editBtn.addEventListener('click', (e) => {
                    console.log('Edit button clicked');
                    e.preventDefault();
                    try {
                        this.toggleProfileEdit(true);
                    } catch (error) {
                        console.error('Error in edit button handler:', error);
                    }
                });
                console.log('Edit button listener added');
            }
            
            if (saveBtn) {
                saveBtn.addEventListener('click', (e) => {
                    console.log('Save button clicked');
                    e.preventDefault();
                    try {
                        this.saveProfile();
                    } catch (error) {
                        console.error('Error in save button handler:', error);
                    }
                });
                console.log('Save button listener added');
            }
            
            if (cancelBtn) {
                cancelBtn.addEventListener('click', (e) => {
                    console.log('Cancel button clicked');
                    e.preventDefault();
                    try {
                        this.toggleProfileEdit(false);
                    } catch (error) {
                        console.error('Error in cancel button handler:', error);
                    }
                });
                console.log('Cancel button listener added');
            }
            
            // Quick actions
            const createBoardBtn = document.getElementById('createBoardBtn');
            const uploadPinBtn = document.getElementById('uploadPinBtn');
            
            console.log('Quick action buttons found:', { createBoardBtn: !!createBoardBtn, uploadPinBtn: !!uploadPinBtn });
            
            if (createBoardBtn) {
                createBoardBtn.addEventListener('click', (e) => {
                    console.log('Create Board button clicked');
                    e.preventDefault();
                    try {
                        this.createBoard();
                    } catch (error) {
                        console.error('Error in create board handler:', error);
                        alert('Error creating board: ' + error.message);
                    }
                });
                console.log('Create Board button listener added');
            }
            
            if (uploadPinBtn) {
                uploadPinBtn.addEventListener('click', (e) => {
                    console.log('Upload Pin button clicked');
                    e.preventDefault();
                    try {
                        this.uploadPin();
                    } catch (error) {
                        console.error('Error in upload pin handler:', error);
                        alert('Error uploading pin: ' + error.message);
                    }
                });
                console.log('Upload Pin button listener added');
            }
            
            // View controls
            const viewBtns = document.querySelectorAll('.view-btn');
            console.log('View buttons found:', viewBtns.length);
            viewBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const view = e.target.getAttribute('data-view');
                    console.log('View button clicked:', view);
                    try {
                        this.changeView(view);
                    } catch (error) {
                        console.error('Error changing view:', error);
                    }
                });
            });
            
            // Navigation items
            const navItems = document.querySelectorAll('.profile-nav-item');
            console.log('Navigation items found:', navItems.length);
            navItems.forEach((item, index) => {
                console.log(`Nav item ${index}:`, item.getAttribute('data-view'));
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    const view = e.currentTarget.getAttribute('data-view');
                    console.log('Navigation item clicked:', view);
                    try {
                        this.switchNavView(view);
                    } catch (error) {
                        console.error('Error switching nav view:', error);
                    }
                });
            });
            
            // Search functionality
            const searchInput = document.getElementById('searchInput');
            const searchBtn = document.querySelector('.search-btn');
            
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    try {
                        this.searchContent(e.target.value);
                    } catch (error) {
                        console.error('Error in search:', error);
                    }
                });
                
                // Handle Enter key
                searchInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        try {
                            this.searchContent(e.target.value);
                        } catch (error) {
                            console.error('Error in search:', error);
                        }
                    }
                });
            }
            
            if (searchBtn) {
                searchBtn.addEventListener('click', () => {
                    const query = searchInput ? searchInput.value : '';
                    try {
                        this.searchContent(query);
                    } catch (error) {
                        console.error('Error in search:', error);
                    }
                });
            }
            
            // Card interactions
            try {
                this.setupCardInteractions();
            } catch (error) {
                console.error('Error setting up card interactions:', error);
            }
            
            console.log('All event listeners setup completed');
            
        } catch (error) {
            console.error('Error setting up event listeners:', error);
        }
    }
    
    loadUserProfile() {
        console.log('loadUserProfile called');
        
        // Check if auth functions are available
        let authState = { isAuthenticated: false, user: null };
        let userData = null;
        
        if (typeof checkAuthState === 'function') {
            authState = checkAuthState();
            console.log('Auth state from checkAuthState:', authState);
        } else {
            console.warn('checkAuthState function not available');
        }
        
        if (typeof getCurrentUser === 'function') {
            userData = getCurrentUser();
            console.log('User data from getCurrentUser:', userData);
        } else {
            console.warn('getCurrentUser function not available');
        }
        
        // Try to get user data from multiple sources
        const user = userData || authState.user || {};
        const isAuth = authState.isAuthenticated || (userData && userData.email);
        
        console.log('Final user data:', { isAuth, user });
        
        if (!isAuth || !user.email) {
            // Show demo/guest profile with sample data
            this.loadDemoProfile();
            return;
        }
        
        // Use user data if available, otherwise show default values
        const displayName = user.name || user.username || 'User';
        const displayEmail = user.email || '';
        const displayUsername = user.username || user.email?.split('@')[0] || 'user';
        const displayBio = user.bio || 'Creative enthusiast sharing inspiration ✨';
        const displayLocation = user.location || '';
        
        // Update profile display elements
        const profileName = document.getElementById('profileNameDisplay');
        const profileUsername = document.getElementById('profileUsernameDisplay');
        const profileAvatar = document.getElementById('profileAvatarDisplay');
        const profileBio = document.getElementById('profileBioDisplay');
        
        if (profileName) profileName.textContent = displayName;
        if (profileUsername) profileUsername.textContent = `@${displayUsername}`;
        if (profileAvatar) profileAvatar.textContent = displayName.charAt(0).toUpperCase();
        if (profileBio) profileBio.textContent = displayBio;
        
        // Update edit form with current values
        const editName = document.getElementById('editName');
        const editUsername = document.getElementById('editUsername');
        const editBio = document.getElementById('editBio');
        const editLocation = document.getElementById('editLocation');
        
        if (editName) editName.value = displayName;
        if (editUsername) editUsername.value = displayUsername;
        if (editBio) editBio.value = displayBio;
        if (editLocation) editLocation.value = displayLocation;
        
        // Update stats (mock data for now, but could be from API)
        this.updateStats();
        
        // Log user data for debugging
        console.log('Loaded user profile:', {
            isAuth,
            user,
            displayName,
            displayUsername,
            displayBio
        });
    }
    
    loadDemoProfile() {
        console.log('Loading demo profile for guest user...');
        
        // Demo user data for testing
        const demoUser = {
            name: 'Creative User',
            username: 'creativeuser',
            bio: 'Passionate about design, photography, and creative inspiration ✨',
            location: 'Design Studio'
        };
        
        // Update profile display elements
        const profileName = document.getElementById('profileNameDisplay');
        const profileUsername = document.getElementById('profileUsernameDisplay');
        const profileAvatar = document.getElementById('profileAvatarDisplay');
        const profileBio = document.getElementById('profileBioDisplay');
        
        if (profileName) profileName.textContent = demoUser.name;
        if (profileUsername) profileUsername.textContent = `@${demoUser.username}`;
        if (profileAvatar) profileAvatar.textContent = demoUser.name.charAt(0).toUpperCase();
        if (profileBio) profileBio.textContent = demoUser.bio;
        
        // Update edit form with demo values
        const editName = document.getElementById('editName');
        const editUsername = document.getElementById('editUsername');
        const editBio = document.getElementById('editBio');
        const editLocation = document.getElementById('editLocation');
        
        if (editName) editName.value = demoUser.name;
        if (editUsername) editUsername.value = demoUser.username;
        if (editBio) editBio.value = demoUser.bio;
        if (editLocation) editLocation.value = demoUser.location;
        
        // Update stats
        this.updateStats();
        
        console.log('Demo profile loaded:', demoUser);
    }
    
    loadGuestProfile() {
        console.log('Loading guest profile...');
        
        // Show login prompt in sidebar for guests
        const sidebarContent = document.querySelector('.sidebar-content');
        if (sidebarContent) {
            sidebarContent.innerHTML = `
                <div class="guest-profile">
                    <div class="guest-avatar">👤</div>
                    <h3>Welcome to InspoSphere!</h3>
                    <p>Sign in to create boards, save pins, and share your inspiration.</p>
                    <div class="guest-actions">
                        <a href="login.html" class="btn btn-primary" style="width: 100%; margin-bottom: 12px; text-align: center; display: block; text-decoration: none;">Sign In</a>
                        <a href="signup.html" class="btn btn-ghost" style="width: 100%; text-align: center; display: block; text-decoration: none;">Create Account</a>
                    </div>
                    <div class="guest-explore">
                        <h4>Explore Popular Boards</h4>
                        <div class="popular-categories">
                            <span class="category-tag">Design</span>
                            <span class="category-tag">Photography</span>
                            <span class="category-tag">Travel</span>
                            <span class="category-tag">Food</span>
                        </div>
                    </div>
                </div>
            `;
        }
        
        // Update stats for guest
        const boardsCount = document.getElementById('boardsCount');
        const pinsCount = document.getElementById('pinsCount');
        const followingCount = document.getElementById('followingCount');
        
        if (boardsCount) boardsCount.textContent = '10';
        if (pinsCount) pinsCount.textContent = '100+';
        if (followingCount) followingCount.textContent = '0';
    }
    
    updateStats() {
        const boardsCount = document.getElementById('boardsCount');
        const pinsCount = document.getElementById('pinsCount');
        const followingCount = document.getElementById('followingCount');
        
        // Get actual counts from the page
        const boardCards = document.querySelectorAll('.pinterest-card');
        
        if (boardsCount) boardsCount.textContent = boardCards.length;
        if (pinsCount) pinsCount.textContent = Math.floor(Math.random() * 200) + 50; // Mock data
        if (followingCount) followingCount.textContent = Math.floor(Math.random() * 100) + 20; // Mock data
    }
    
    toggleProfileEdit(enable) {
        console.log('toggleProfileEdit called with:', enable);
        
        const displayDiv = document.getElementById('profileDisplay');
        const editForm = document.getElementById('profileEditForm');
        const editBtn = document.getElementById('editProfileBtn');
        
        console.log('Profile elements found:', { 
            displayDiv: !!displayDiv, 
            editForm: !!editForm, 
            editBtn: !!editBtn 
        });
        
        if (!displayDiv || !editForm || !editBtn) {
            console.error('Required profile elements not found');
            return;
        }
        
        if (enable) {
            displayDiv.style.display = 'none';
            editForm.style.display = 'block';
            editBtn.textContent = '👁️ View';
            editBtn.innerHTML = '👁️ View';
            this.isEditingProfile = true;
            console.log('Switched to edit mode');
        } else {
            displayDiv.style.display = 'block';
            editForm.style.display = 'none';
            editBtn.textContent = '✏️ Edit';
            editBtn.innerHTML = '✏️ Edit';
            this.isEditingProfile = false;
            console.log('Switched to view mode');
        }
    }
    
    saveProfile() {
        const editName = document.getElementById('editName').value.trim();
        const editUsername = document.getElementById('editUsername').value.trim();
        const editBio = document.getElementById('editBio').value.trim();
        const editLocation = document.getElementById('editLocation').value.trim();
        
        // Validate required fields
        if (!editName) {
            this.showToast('Name is required!', 'error');
            return;
        }
        
        if (!editUsername) {
            this.showToast('Username is required!', 'error');
            return;
        }
        
        // Update display immediately
        const profileName = document.getElementById('profileNameDisplay');
        const profileUsername = document.getElementById('profileUsernameDisplay');
        const profileBio = document.getElementById('profileBioDisplay');
        const profileAvatar = document.getElementById('profileAvatarDisplay');
        
        if (profileName) profileName.textContent = editName;
        if (profileUsername) profileUsername.textContent = `@${editUsername}`;
        if (profileBio) profileBio.textContent = editBio || 'Creative enthusiast sharing inspiration ✨';
        if (profileAvatar) profileAvatar.textContent = editName.charAt(0).toUpperCase();
        
        // Update localStorage with current user data
        const currentUser = getCurrentUser() || {};
        const updatedUser = {
            ...currentUser,
            name: editName,
            username: editUsername,
            bio: editBio || 'Creative enthusiast sharing inspiration ✨',
            location: editLocation
        };
        
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        // Update navigation to reflect changes
        if (typeof updateNavigation === 'function') {
            updateNavigation();
        }
        
        // Show success message
        this.showToast('Profile updated successfully! ✨', 'success');
        
        // Switch back to display mode
        this.toggleProfileEdit(false);
        
        // Log for debugging
        console.log('Profile saved:', updatedUser);
    }
    
    toggleSidebar() {
        const sidebar = document.getElementById('profileSidebar');
        const overlay = document.querySelector('.sidebar-overlay') || this.createOverlay();
        
        if (this.isSidebarOpen) {
            this.closeSidebar();
        } else {
            this.openSidebar();
        }
    }
    
    openSidebar() {
        const sidebar = document.getElementById('profileSidebar');
        const overlay = document.querySelector('.sidebar-overlay') || this.createOverlay();
        
        sidebar.classList.add('active');
        overlay.classList.add('active');
        this.isSidebarOpen = true;
    }
    
    closeSidebar() {
        const sidebar = document.getElementById('profileSidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        
        sidebar.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        this.isSidebarOpen = false;
    }
    
    createOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);
        
        overlay.addEventListener('click', () => this.closeSidebar());
        
        return overlay;
    }
    
    changeView(view) {
        const viewBtns = document.querySelectorAll('.view-btn');
        const container = document.getElementById('masonryContainer');
        
        // Update active button
        viewBtns.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        // Change layout
        container.className = `${view}-container`;
        this.currentView = view;
        
        // Apply different layouts
        switch (view) {
            case 'masonry':
                this.setupMasonryLayout();
                break;
            case 'grid':
                this.setupGridLayout();
                break;
            case 'list':
                this.setupListLayout();
                break;
        }
        
        this.showToast(`Switched to ${view} view`, 'success');
    }
    
    setupGridLayout() {
        const container = document.getElementById('masonryContainer');
        if (!container) return;
        
        // Remove masonry-specific styles and apply grid
        container.style.columns = 'unset';
        container.style.columnGap = 'unset';
        container.style.display = 'grid';
        container.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';
        container.style.gap = '20px';
        container.style.padding = '20px';
        
        // Reset card styles for grid
        const cards = container.querySelectorAll('.pinterest-card');
        cards.forEach((card, index) => {
            card.style.breakInside = 'unset';
            card.style.marginBottom = '0';
            card.style.animationDelay = `${index * 0.05}s`;
            card.style.animation = 'cardFadeIn 0.3s ease forwards';
        });
    }
    
    setupListLayout() {
        const container = document.getElementById('masonryContainer');
        if (!container) return;
        
        // Apply list layout
        container.style.columns = 'unset';
        container.style.columnGap = 'unset';
        container.style.display = 'block';
        container.style.gridTemplateColumns = 'unset';
        container.style.gap = 'unset';
        container.style.padding = '20px';
        
        // Modify cards for list view
        const cards = container.querySelectorAll('.pinterest-card');
        cards.forEach((card, index) => {
            card.style.breakInside = 'unset';
            card.style.marginBottom = '16px';
            card.style.display = 'flex';
            card.style.flexDirection = 'row';
            card.style.height = '120px';
            card.style.animationDelay = `${index * 0.05}s`;
            card.style.animation = 'cardSlideIn 0.3s ease forwards';
            
            // Adjust card image for list view
            const cardImage = card.querySelector('.card-image');
            if (cardImage) {
                cardImage.style.width = '120px';
                cardImage.style.height = '120px';
                cardImage.style.flexShrink = '0';
            }
            
            // Adjust card content for list view
            const cardContent = card.querySelector('.card-content');
            if (cardContent) {
                cardContent.style.flex = '1';
                cardContent.style.padding = '16px';
                cardContent.style.display = 'flex';
                cardContent.style.flexDirection = 'column';
                cardContent.style.justifyContent = 'center';
            }
        });
    }
    
    setupMasonryLayout() {
        const container = document.getElementById('masonryContainer');
        if (!container) return;
        
        // Reset to masonry layout
        container.style.display = 'block';
        container.style.columns = '4';
        container.style.columnGap = '20px';
        container.style.padding = '20px';
        container.style.gridTemplateColumns = 'unset';
        container.style.gap = 'unset';
        
        // Reset card styles for masonry
        const cards = container.querySelectorAll('.pinterest-card');
        cards.forEach((card, index) => {
            card.style.breakInside = 'avoid';
            card.style.marginBottom = '20px';
            card.style.display = 'block';
            card.style.flexDirection = 'unset';
            card.style.height = 'auto';
            card.style.animationDelay = `${index * 0.1}s`;
            card.style.animation = 'cardFadeIn 0.5s ease forwards';
            
            // Reset card image
            const cardImage = card.querySelector('.card-image');
            if (cardImage) {
                cardImage.style.width = '100%';
                cardImage.style.height = 'auto';
                cardImage.style.flexShrink = 'unset';
            }
            
            // Reset card content
            const cardContent = card.querySelector('.card-content');
            if (cardContent) {
                cardContent.style.flex = 'unset';
                cardContent.style.padding = '16px';
                cardContent.style.display = 'block';
                cardContent.style.flexDirection = 'unset';
                cardContent.style.justifyContent = 'unset';
            }
        });
        
        // Responsive columns
        if (window.innerWidth <= 768) {
            container.style.columns = '2';
        } else if (window.innerWidth <= 1024) {
            container.style.columns = '3';
        }
    }
    
    switchNavView(view) {
        const navItems = document.querySelectorAll('.profile-nav-item');
        
        // Update active nav item
        navItems.forEach(item => item.classList.remove('active'));
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        // Load content based on view
        this.loadViewContent(view);
    }
    
    loadViewContent(view) {
        const container = document.getElementById('masonryContainer');
        
        switch (view) {
            case 'boards':
                this.loadBoardsView(container);
                break;
            case 'pins':
                this.loadPinsView(container);
                break;
            case 'liked':
                this.loadLikedView(container);
                break;
            case 'following':
                this.loadFollowingView(container);
                break;
            case 'activity':
                this.loadActivityView(container);
                break;
            case 'settings':
                this.loadSettingsView(container);
                break;
        }
    }
    
    loadBoardsView(container) {
        // Restore original boards content and ensure visibility
        const originalContent = `
            <!-- Photography Collection -->
            <div class="pinterest-card" data-category="photography">
                <div class="card-image">
                    <img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=300&h=400&fit=crop" alt="Photography" loading="lazy">
                    <div class="card-overlay">
                        <button class="card-action-btn save-btn">💾</button>
                        <button class="card-action-btn share-btn">🔗</button>
                        <button class="card-action-btn more-btn">⋯</button>
                    </div>
                </div>
                <div class="card-content">
                    <h3>Photography Collection</h3>
                    <p>Beautiful shots and camera techniques</p>
                    <div class="card-stats">
                        <span>47 pins</span>
                        <span>•</span>
                        <span>3.2k views</span>
                    </div>
                </div>
            </div>

            <!-- Travel Dreams -->
            <div class="pinterest-card" data-category="travel">
                <div class="card-image">
                    <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=300&h=500&fit=crop" alt="Travel" loading="lazy">
                    <div class="card-overlay">
                        <button class="card-action-btn save-btn">💾</button>
                        <button class="card-action-btn share-btn">🔗</button>
                        <button class="card-action-btn more-btn">⋯</button>
                    </div>
                </div>
                <div class="card-content">
                    <h3>Travel Dreams</h3>
                    <p>Places to visit and adventure inspiration</p>
                    <div class="card-stats">
                        <span>62 pins</span>
                        <span>•</span>
                        <span>5.1k views</span>
                    </div>
                </div>
            </div>

            <!-- Recipe Collection -->
            <div class="pinterest-card" data-category="food">
                <div class="card-image">
                    <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=350&fit=crop" alt="Recipes" loading="lazy">
                    <div class="card-overlay">
                        <button class="card-action-btn save-btn">💾</button>
                        <button class="card-action-btn share-btn">🔗</button>
                        <button class="card-action-btn more-btn">⋯</button>
                    </div>
                </div>
                <div class="card-content">
                    <h3>Recipe Collection</h3>
                    <p>Delicious meals and cooking tips</p>
                    <div class="card-stats">
                        <span>89 pins</span>
                        <span>•</span>
                        <span>7.8k views</span>
                    </div>
                </div>
            </div>

            <!-- Design Inspiration -->
            <div class="pinterest-card" data-category="design">
                <div class="card-image">
                    <img src="https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=300&h=450&fit=crop" alt="Design" loading="lazy">
                    <div class="card-overlay">
                        <button class="card-action-btn save-btn">💾</button>
                        <button class="card-action-btn share-btn">🔗</button>
                        <button class="card-action-btn more-btn">⋯</button>
                    </div>
                </div>
                <div class="card-content">
                    <h3>Design Inspiration</h3>
                    <p>UI/UX designs and creative layouts</p>
                    <div class="card-stats">
                        <span>156 pins</span>
                        <span>•</span>
                        <span>12.4k views</span>
                    </div>
                </div>
            </div>

            <!-- Fitness Goals -->
            <div class="pinterest-card" data-category="fitness">
                <div class="card-image">
                    <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=380&fit=crop" alt="Fitness" loading="lazy">
                    <div class="card-overlay">
                        <button class="card-action-btn save-btn">💾</button>
                        <button class="card-action-btn share-btn">🔗</button>
                        <button class="card-action-btn more-btn">⋯</button>
                    </div>
                </div>
                <div class="card-content">
                    <h3>Fitness Goals</h3>
                    <p>Workout routines and healthy lifestyle</p>
                    <div class="card-stats">
                        <span>34 pins</span>
                        <span>•</span>
                        <span>2.1k views</span>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML = originalContent;
        
        // Re-setup card interactions for restored content
        setTimeout(() => {
            this.setupCardInteractions();
            this.setupMasonryLayout();
        }, 100);
    }
    
    loadPinsView(container) {
        container.innerHTML = `
            <div class="view-message">
                <h3>Your Pins</h3>
                <p>Individual pins you've saved will appear here</p>
                <button class="btn btn-primary" onclick="pinterestBoards.uploadPin()">Upload Your First Pin</button>
            </div>
        `;
    }
    
    loadLikedView(container) {
        container.innerHTML = `
            <div class="view-message">
                <h3>Liked Pins</h3>
                <p>Pins you've liked will appear here</p>
                <div class="placeholder-cards">
                    <div class="placeholder-card">❤️ Start liking pins to see them here</div>
                </div>
            </div>
        `;
    }
    
    loadFollowingView(container) {
        container.innerHTML = `
            <div class="view-message">
                <h3>Following</h3>
                <p>People and boards you follow</p>
                <div class="following-list">
                    <div class="following-item">
                        <div class="following-avatar">A</div>
                        <div class="following-info">
                            <h4>Alex Photography</h4>
                            <p>Professional photographer</p>
                        </div>
                        <button class="btn btn-ghost">Following</button>
                    </div>
                </div>
            </div>
        `;
    }
    
    loadActivityView(container) {
        container.innerHTML = `
            <div class="view-message">
                <h3>Recent Activity</h3>
                <div class="activity-feed">
                    <div class="activity-item">
                        <div class="activity-icon">📌</div>
                        <div class="activity-text">You pinned a new item</div>
                        <div class="activity-time">2 hours ago</div>
                    </div>
                    <div class="activity-item">
                        <div class="activity-icon">📋</div>
                        <div class="activity-text">You created a new board</div>
                        <div class="activity-time">1 day ago</div>
                    </div>
                </div>
            </div>
        `;
    }
    
    loadSettingsView(container) {
        container.innerHTML = `
            <div class="view-message">
                <h3>Account Settings</h3>
                <div class="settings-form">
                    <div class="setting-item">
                        <label>Email Notifications</label>
                        <input type="checkbox" checked>
                    </div>
                    <div class="setting-item">
                        <label>Public Profile</label>
                        <input type="checkbox" checked>
                    </div>
                    <div class="setting-item">
                        <label>Search Engine Indexing</label>
                        <input type="checkbox">
                    </div>
                </div>
            </div>
        `;
    }
    
    createBoard() {
        // Create a modal dialog for better UX
        const modal = document.createElement('div');
        modal.className = 'create-board-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Create New Board</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label for="boardName">Board Name</label>
                        <input type="text" id="boardName" placeholder="e.g., My Favorite Places" maxlength="50">
                    </div>
                    <div class="form-group">
                        <label for="boardDescription">Description (optional)</label>
                        <textarea id="boardDescription" placeholder="What's this board about?" rows="3" maxlength="200"></textarea>
                    </div>
                    <div class="form-group">
                        <label for="boardPrivacy">Privacy</label>
                        <select id="boardPrivacy">
                            <option value="public">Public - Anyone can see this board</option>
                            <option value="private">Private - Only you can see this board</option>
                        </select>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-ghost cancel-board">Cancel</button>
                    <button class="btn btn-primary create-board">Create Board</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners
        const closeBtn = modal.querySelector('.modal-close');
        const cancelBtn = modal.querySelector('.cancel-board');
        const createBtn = modal.querySelector('.create-board');
        const nameInput = modal.querySelector('#boardName');
        
        const closeModal = () => {
            modal.remove();
        };
        
        closeBtn.addEventListener('click', closeModal);
        cancelBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        createBtn.addEventListener('click', () => {
            const name = nameInput.value.trim();
            const description = modal.querySelector('#boardDescription').value.trim();
            const privacy = modal.querySelector('#boardPrivacy').value;
            
            if (!name) {
                nameInput.focus();
                this.showToast('Please enter a board name', 'error');
                return;
            }
            
            // Create new board card
            this.addNewBoardCard(name, description, privacy);
            closeModal();
            this.showToast(`Board "${name}" created! 📋`, 'success');
        });
        
        // Focus on name input
        nameInput.focus();
    }
    
    addNewBoardCard(name, description, privacy) {
        const container = document.getElementById('masonryContainer');
        const newCard = document.createElement('div');
        newCard.className = 'pinterest-card';
        newCard.setAttribute('data-category', 'custom');
        
        // Generate a random placeholder image
        const imageUrls = [
            'https://images.unsplash.com/photo-1557683316-973673baf926?w=300&h=400&fit=crop',
            'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&h=350&fit=crop',
            'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=450&fit=crop',
            'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=380&fit=crop'
        ];
        const randomImage = imageUrls[Math.floor(Math.random() * imageUrls.length)];
        
        newCard.innerHTML = `
            <div class="card-image">
                <img src="${randomImage}" alt="${name}" loading="lazy">
                <div class="card-overlay">
                    <button class="card-action-btn save-btn">💾</button>
                    <button class="card-action-btn share-btn">🔗</button>
                    <button class="card-action-btn more-btn">⋯</button>
                </div>
            </div>
            <div class="card-content">
                <h3>${name}</h3>
                <p>${description || 'Your new creative collection'}</p>
                <div class="card-stats">
                    <span>0 pins</span>
                    <span>•</span>
                    <span>${privacy === 'private' ? '🔒 Private' : '👁️ Public'}</span>
                </div>
            </div>
        `;
        
        // Add to beginning of container
        container.insertBefore(newCard, container.firstChild);
        
        // Setup interactions for new card
        this.setupSingleCardInteraction(newCard);
        
        // Update stats and layout
        this.updateStats();
        this.setupMasonryLayout();
        
        // Animate in
        newCard.style.animation = 'cardFadeIn 0.5s ease forwards';
    }
    
    setupSingleCardInteraction(card) {
        // Save button
        const saveBtn = card.querySelector('.save-btn');
        if (saveBtn) {
            saveBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.savePin(card);
            });
        }
        
        // Share button
        const shareBtn = card.querySelector('.share-btn');
        if (shareBtn) {
            shareBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.sharePin(card);
            });
        }
        
        // More button
        const moreBtn = card.querySelector('.more-btn');
        if (moreBtn) {
            moreBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.showCardMenu(card, e);
            });
        }
        
        // Card click
        card.addEventListener('click', () => {
            this.openCard(card);
        });
    }

    uploadPin() {
        // Create a modal for pin upload
        const modal = document.createElement('div');
        modal.className = 'upload-pin-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Upload a Pin</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="upload-area">
                        <div class="upload-dropzone" id="uploadDropzone">
                            <div class="upload-icon">📷</div>
                            <p>Drag and drop an image here, or click to select</p>
                            <input type="file" id="pinImageInput" accept="image/*" style="display: none;">
                            <button class="btn btn-ghost" onclick="document.getElementById('pinImageInput').click()">Choose Image</button>
                        </div>
                        <div class="image-preview" id="imagePreview" style="display: none;">
                            <img id="previewImg" src="" alt="Preview">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="pinTitle">Title</label>
                        <input type="text" id="pinTitle" placeholder="Add a title" maxlength="100">
                    </div>
                    <div class="form-group">
                        <label for="pinDescription">Description</label>
                        <textarea id="pinDescription" placeholder="Tell everyone what your Pin is about" rows="3" maxlength="500"></textarea>
                    </div>
                    <div class="form-group">
                        <label for="pinBoard">Save to board</label>
                        <select id="pinBoard">
                            <option value="">Select a board...</option>
                            <option value="photography">Photography Collection</option>
                            <option value="travel">Travel Dreams</option>
                            <option value="design">Design Inspiration</option>
                            <option value="create-new">+ Create new board</option>
                        </select>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-ghost cancel-pin">Cancel</button>
                    <button class="btn btn-primary save-pin" disabled>Save Pin</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add event listeners
        const closeBtn = modal.querySelector('.modal-close');
        const cancelBtn = modal.querySelector('.cancel-pin');
        const saveBtn = modal.querySelector('.save-pin');
        const fileInput = modal.querySelector('#pinImageInput');
        const titleInput = modal.querySelector('#pinTitle');
        const boardSelect = modal.querySelector('#pinBoard');
        
        const closeModal = () => {
            modal.remove();
        };
        
        closeBtn.addEventListener('click', closeModal);
        cancelBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // File input handling
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const preview = modal.querySelector('#imagePreview');
                    const previewImg = modal.querySelector('#previewImg');
                    const dropzone = modal.querySelector('#uploadDropzone');
                    
                    previewImg.src = e.target.result;
                    preview.style.display = 'block';
                    dropzone.style.display = 'none';
                    
                    this.validatePinForm(modal);
                };
                reader.readAsDataURL(file);
            }
        });
        
        // Form validation
        const validateForm = () => this.validatePinForm(modal);
        titleInput.addEventListener('input', validateForm);
        boardSelect.addEventListener('change', validateForm);
        
        saveBtn.addEventListener('click', () => {
            const title = titleInput.value.trim();
            const description = modal.querySelector('#pinDescription').value.trim();
            const board = boardSelect.value;
            
            if (title && board && fileInput.files[0]) {
                this.showToast(`Pin "${title}" saved to ${board}! 📌`, 'success');
                closeModal();
                // Here you would typically upload to your backend
            }
        });
    }
    
    validatePinForm(modal) {
        const saveBtn = modal.querySelector('.save-pin');
        const title = modal.querySelector('#pinTitle').value.trim();
        const board = modal.querySelector('#pinBoard').value;
        const fileInput = modal.querySelector('#pinImageInput');
        
        const isValid = title && board && fileInput.files.length > 0;
        saveBtn.disabled = !isValid;
        saveBtn.style.opacity = isValid ? '1' : '0.5';
    }
    
    searchContent(query) {
        const cards = document.querySelectorAll('.pinterest-card');
        const searchTerm = query.toLowerCase().trim();
        let visibleCount = 0;
        
        cards.forEach(card => {
            const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const description = card.querySelector('p')?.textContent.toLowerCase() || '';
            const category = card.getAttribute('data-category')?.toLowerCase() || '';
            
            const isMatch = searchTerm === '' || 
                          title.includes(searchTerm) || 
                          description.includes(searchTerm) || 
                          category.includes(searchTerm);
            
            if (isMatch) {
                card.style.display = 'block';
                card.style.animation = 'cardFadeIn 0.3s ease forwards';
                visibleCount++;
            } else {
                card.style.animation = 'cardFadeOut 0.3s ease forwards';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
        
        // Show search results message
        this.updateSearchResults(query, visibleCount, cards.length);
        
        // Recalculate layout after search
        setTimeout(() => {
            if (this.currentView === 'masonry') {
                this.setupMasonryLayout();
            }
        }, 350);
    }
    
    updateSearchResults(query, visibleCount, totalCount) {
        // Remove existing search message
        const existingMessage = document.querySelector('.search-results-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Add search results message
        if (query.trim() !== '') {
            const container = document.getElementById('masonryContainer');
            const message = document.createElement('div');
            message.className = 'search-results-message';
            message.innerHTML = `
                <div class="search-summary">
                    <p>Showing ${visibleCount} of ${totalCount} boards for "${query}"</p>
                    ${visibleCount === 0 ? '<p class="no-results">No boards found. Try a different search term.</p>' : ''}
                    <button class="btn btn-ghost clear-search" onclick="pinterestBoards.clearSearch()">Clear Search</button>
                </div>
            `;
            
            container.parentNode.insertBefore(message, container);
        }
    }
    
    clearSearch() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = '';
            this.searchContent('');
        }
    }
    
    setupCardInteractions() {
        const cards = document.querySelectorAll('.pinterest-card');
        
        cards.forEach(card => {
            // Save button
            const saveBtn = card.querySelector('.save-btn');
            if (saveBtn) {
                saveBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.savePin(card);
                });
            }
            
            // Share button
            const shareBtn = card.querySelector('.share-btn');
            if (shareBtn) {
                shareBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.sharePin(card);
                });
            }
            
            // More button
            const moreBtn = card.querySelector('.more-btn');
            if (moreBtn) {
                moreBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.showCardMenu(card, e);
                });
            }
            
            // Card click
            card.addEventListener('click', () => {
                this.openCard(card);
            });
        });
    }
    
    savePin(card) {
        const title = card.querySelector('h3').textContent;
        this.showToast(`Saved "${title}" to your pins! 💾`, 'success');
    }
    
    sharePin(card) {
        const title = card.querySelector('h3').textContent;
        if (navigator.share) {
            navigator.share({
                title: title,
                text: `Check out this board: ${title}`,
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            this.showToast('Link copied to clipboard! 🔗', 'success');
        }
    }
    
    showCardMenu(card, event) {
        // Simple alert for now - could be enhanced with a proper context menu
        const title = card.querySelector('h3').textContent;
        const options = ['Edit board', 'Delete board', 'Download', 'Report'];
        const choice = prompt(`Options for "${title}":\n1. Edit board\n2. Delete board\n3. Download\n4. Report\n\nEnter number:`);
        
        switch (choice) {
            case '1':
                this.editBoard(card);
                break;
            case '2':
                this.deleteBoard(card);
                break;
            case '3':
                this.downloadBoard(card);
                break;
            case '4':
                this.reportBoard(card);
                break;
        }
    }
    
    editBoard(card) {
        const title = card.querySelector('h3').textContent;
        const newTitle = prompt('Edit board name:', title);
        if (newTitle && newTitle !== title) {
            card.querySelector('h3').textContent = newTitle;
            this.showToast('Board updated! ✏️', 'success');
        }
    }
    
    deleteBoard(card) {
        const title = card.querySelector('h3').textContent;
        if (confirm(`Are you sure you want to delete "${title}"?`)) {
            card.style.animation = 'cardFadeOut 0.3s ease forwards';
            setTimeout(() => {
                card.remove();
                this.updateStats();
                this.setupMasonryLayout();
            }, 300);
            this.showToast('Board deleted', 'info');
        }
    }
    
    downloadBoard(card) {
        const title = card.querySelector('h3').textContent;
        this.showToast(`Download "${title}" feature coming soon! ⬇️`, 'info');
    }
    
    reportBoard(card) {
        const title = card.querySelector('h3').textContent;
        this.showToast(`Reported "${title}". Thank you for keeping our community safe! 🛡️`, 'info');
    }
    
    openCard(card) {
        const title = card.querySelector('h3').textContent;
        const category = card.getAttribute('data-category');
        
        // Navigate to board detail page
        window.location.href = `board-detail.html?board=${encodeURIComponent(title.toLowerCase().replace(/ /g, '-'))}`;
    }
    
    handleResize() {
        if (window.innerWidth <= 768 && this.isSidebarOpen) {
            // Keep sidebar behavior on mobile
        }
        
        // Recalculate masonry layout
        setTimeout(() => this.setupMasonryLayout(), 100);
    }
    
    setupResponsiveDesign() {
        // Create overlay for mobile
        if (window.innerWidth <= 768) {
            this.createOverlay();
        }
    }
    
    showToast(message, type = 'info') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        // Style the toast
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: type === 'success' ? '#4a90e2' : type === 'error' ? '#ff6b6b' : '#627d98',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '8px',
            zIndex: '10000',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            transform: 'translateY(100px)',
            transition: 'transform 0.3s ease'
        });
        
        document.body.appendChild(toast);
        
        // Animate in
        setTimeout(() => {
            toast.style.transform = 'translateY(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.transform = 'translateY(100px)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize Pinterest Boards when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - checking for boards page...');
    console.log('Current pathname:', window.location.pathname);
    console.log('Includes boards.html:', window.location.pathname.includes('boards.html'));
    console.log('Includes boards:', window.location.pathname.includes('boards'));
    
    if (window.location.pathname.includes('boards.html') || window.location.pathname.includes('boards') || window.location.pathname === '/boards') {
        console.log('Boards page detected, initializing...');
        
        // Add a small delay to ensure all dependencies are loaded
        setTimeout(() => {
            console.log('Starting Pinterest Boards initialization...');
            
            // Test if we can find key elements
            const createBoardBtn = document.getElementById('createBoardBtn');
            const editProfileBtn = document.getElementById('editProfileBtn');
            const navMenu = document.getElementById('navMenu');
            
            console.log('Key elements found:', {
                createBoardBtn: !!createBoardBtn,
                editProfileBtn: !!editProfileBtn,
                navMenu: !!navMenu
            });
            
            if (createBoardBtn) {
                console.log('Adding test event listener to create board button...');
                createBoardBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    console.log('Create Board button clicked!');
                    alert('Create Board button is working!');
                });
            }
            
            if (editProfileBtn) {
                console.log('Adding test event listener to edit profile button...');
                editProfileBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    console.log('Edit Profile button clicked!');
                    alert('Edit Profile button is working!');
                });
            }
            
            // Try to initialize the main class
            try {
                console.log('Initializing PinterestBoards class...');
                window.pinterestBoards = new PinterestBoards();
                console.log('PinterestBoards initialized successfully!');
            } catch (error) {
                console.error('Error initializing PinterestBoards:', error);
            }
            
        }, 500); // Increased delay
    } else {
        console.log('Not boards page, skipping initialization');
    }
});

// Add fadeOut animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes cardFadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.8);
        }
    }
    
    @keyframes cardFadeIn {
        from {
            opacity: 0;
            transform: scale(0.8) translateY(20px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
    
    @keyframes cardSlideIn {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    /* Modal Styles */
    .create-board-modal,
    .upload-pin-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: modalFadeIn 0.3s ease;
    }
    
    @keyframes modalFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .modal-content {
        background: white;
        border-radius: 16px;
        width: 90%;
        max-width: 500px;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        animation: modalSlideIn 0.3s ease;
    }
    
    @keyframes modalSlideIn {
        from { transform: translateY(-20px) scale(0.95); }
        to { transform: translateY(0) scale(1); }
    }
    
    .modal-header {
        padding: 20px 24px 16px;
        border-bottom: 1px solid #f0f0f0;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .modal-header h3 {
        margin: 0;
        color: #2c3e50;
        font-size: 20px;
        font-weight: 600;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 24px;
        color: #999;
        cursor: pointer;
        padding: 0;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background-color 0.2s;
    }
    
    .modal-close:hover {
        background-color: #f5f5f5;
    }
    
    .modal-body {
        padding: 20px 24px;
    }
    
    .modal-footer {
        padding: 16px 24px 20px;
        border-top: 1px solid #f0f0f0;
        display: flex;
        gap: 12px;
        justify-content: flex-end;
    }
    
    .form-group {
        margin-bottom: 20px;
    }
    
    .form-group label {
        display: block;
        margin-bottom: 8px;
        color: #2c3e50;
        font-weight: 500;
        font-size: 14px;
    }
    
    .form-group input,
    .form-group textarea,
    .form-group select {
        width: 100%;
        padding: 12px 16px;
        border: 2px solid #e3f2fd;
        border-radius: 8px;
        font-size: 14px;
        transition: border-color 0.2s;
        box-sizing: border-box;
    }
    
    .form-group input:focus,
    .form-group textarea:focus,
    .form-group select:focus {
        outline: none;
        border-color: #4a90e2;
    }
    
    /* Upload Pin Modal Specific Styles */
    .upload-area {
        margin-bottom: 20px;
    }
    
    .upload-dropzone {
        border: 2px dashed #e3f2fd;
        border-radius: 12px;
        padding: 40px 20px;
        text-align: center;
        background: #f8fbff;
        transition: all 0.2s;
    }
    
    .upload-dropzone:hover {
        border-color: #4a90e2;
        background: #f0f8ff;
    }
    
    .upload-icon {
        font-size: 48px;
        margin-bottom: 16px;
    }
    
    .upload-dropzone p {
        color: #627d98;
        margin: 0 0 16px;
    }
    
    .image-preview {
        text-align: center;
    }
    
    .image-preview img {
        max-width: 100%;
        max-height: 200px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    .guest-profile {
        text-align: center;
        padding: 20px;
    }
    
    .guest-avatar {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, #4a90e2, #2980b9);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 32px;
        margin: 0 auto 16px;
        box-shadow: 0 4px 12px rgba(74, 144, 226, 0.2);
    }
    
    .guest-profile h3 {
        color: #2c3e50;
        margin: 0 0 12px;
        font-size: 20px;
    }
    
    .guest-profile p {
        color: #627d98;
        margin: 0 0 24px;
        line-height: 1.5;
    }
    
    .guest-actions {
        margin-bottom: 24px;
    }
    
    .guest-explore {
        border-top: 1px solid #e3f2fd;
        padding-top: 20px;
    }
    
    .guest-explore h4 {
        color: #2c3e50;
        margin: 0 0 12px;
        font-size: 16px;
    }
    
    .popular-categories {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: center;
    }
    
    .category-tag {
        background: #f1f8ff;
        color: #4a90e2;
        padding: 6px 12px;
        border-radius: 16px;
        font-size: 12px;
        font-weight: 500;
        border: 1px solid #e3f2fd;
    }
    
    .view-message {
        text-align: center;
        padding: 60px 20px;
        color: #627d98;
    }
    
    .view-message h3 {
        color: #2c3e50;
        margin-bottom: 12px;
        font-size: 24px;
    }
    
    .placeholder-card {
        background: #f8fafc;
        padding: 40px 20px;
        border-radius: 12px;
        margin: 20px;
        border: 2px dashed #e3f2fd;
        color: #627d98;
    }
    
    .following-item {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 16px;
        background: white;
        border-radius: 12px;
        margin: 12px 0;
        box-shadow: 0 2px 8px rgba(74, 144, 226, 0.08);
    }
    
    .following-avatar {
        width: 48px;
        height: 48px;
        background: #4a90e2;
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
    }
    
    .following-info {
        flex: 1;
    }
    
    .following-info h4 {
        margin: 0 0 4px;
        color: #2c3e50;
    }
    
    .following-info p {
        margin: 0;
        color: #627d98;
        font-size: 14px;
    }
    
    .activity-item {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 16px;
        background: white;
        border-radius: 12px;
        margin: 12px 0;
        box-shadow: 0 2px 8px rgba(74, 144, 226, 0.08);
    }
    
    .activity-icon {
        font-size: 20px;
    }
    
    .activity-text {
        flex: 1;
        color: #2c3e50;
    }
    
    .activity-time {
        color: #627d98;
        font-size: 14px;
    }
    
    .settings-form {
        max-width: 400px;
        margin: 0 auto;
    }
    
    .setting-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px;
        background: white;
        border-radius: 12px;
        margin: 12px 0;
        box-shadow: 0 2px 8px rgba(74, 144, 226, 0.08);
    }
    
    .setting-item label {
        color: #2c3e50;
        font-weight: 500;
    }
    
    /* Search Results Styles */
    .search-results-message {
        padding: 20px;
        margin: 20px;
        background: #f8fbff;
        border-radius: 12px;
        border: 1px solid #e3f2fd;
    }
    
    .search-summary {
        text-align: center;
    }
    
    .search-summary p {
        margin: 0 0 12px;
        color: #627d98;
    }
    
    .no-results {
        color: #ff6b6b !important;
        font-weight: 500;
    }
    
    .clear-search {
        margin-top: 8px;
    }
`;
document.head.appendChild(style);