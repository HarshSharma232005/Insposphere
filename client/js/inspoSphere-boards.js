// InspoSphere Boards - Functional Implementation// InspoSphere Boards - Complete Functional Implementation// Pinterest-style Boards Page Functionality - Complete Functional Version// Pinterest-style Boards Page Functionality// Pinterest-style Boards Page Functionality

console.log('Loading InspoSphere Boards functionality...');

console.log('Loading InspoSphere Boards functionality...');

let currentNavView = 'boards';

console.log('Pinterest boards script loading...');

// Initialize page when DOM loads

document.addEventListener('DOMContentLoaded', function() {// Global variable to track current view

    console.log('Initializing boards page...');

    setupEventListeners();let currentNavView = 'boards';console.log('Pinterest boards script loading...');console.log('Pinterest boards script loading...');

    loadUserProfile();

    loadBoardsView();

});

// Main initialization functionclass PinterestBoards {

// Setup all button event listeners

function setupEventListeners() {function initializeBoardsPage() {

    // Main action buttons

    const createBoardBtn = document.getElementById('createBoardBtn');    console.log('Initializing boards page...');    constructor() {

    const uploadPinBtn = document.getElementById('uploadPinBtn');

        

    if (createBoardBtn) {

        createBoardBtn.onclick = function(e) {    // Setup all event listeners        console.log('PinterestBoards constructor called');

            e.preventDefault();

            createBoard();    setupEventListeners();

        };

    }            this.currentView = 'masonry';class PinterestBoards {class PinterestBoards {

    

    if (uploadPinBtn) {    // Load user profile

        uploadPinBtn.onclick = function(e) {

            e.preventDefault();    loadUserProfile();        this.currentNavView = 'boards'; // Track which nav item is active

            uploadPin();

        };    

    }

        // Load initial boards view        this.isEditingProfile = false;    constructor() {    constructor() {

    // Navigation buttons

    const boardsNavBtn = document.getElementById('boardsNavBtn');    loadBoardsView();

    const pinsNavBtn = document.getElementById('pinsNavBtn');

    const likedNavBtn = document.getElementById('likedNavBtn');            this.isSidebarOpen = false;

    const followingNavBtn = document.getElementById('followingNavBtn');

    const activityNavBtn = document.getElementById('activityNavBtn');    console.log('Boards page initialized successfully');

    const settingsNavBtn = document.getElementById('settingsNavBtn');

    const logoutBtn = document.getElementById('logoutBtn');}                console.log('PinterestBoards constructor called');        console.log('PinterestBoards constructor called');

    

    if (boardsNavBtn) {

        boardsNavBtn.onclick = function(e) {

            e.preventDefault();// Setup all event listeners for buttons        try {

            showBoardsView();

        };function setupEventListeners() {

    }

        console.log('Setting up event listeners...');            this.init();        this.currentView = 'masonry';        this.currentView = 'masonry';

    if (pinsNavBtn) {

        pinsNavBtn.onclick = function(e) {    

            e.preventDefault();

            showPinsView();    // Main action buttons            console.log('PinterestBoards initialization completed');

        };

    }    const createBoardBtn = document.getElementById('createBoardBtn');

    

    if (likedNavBtn) {    const uploadPinBtn = document.getElementById('uploadPinBtn');        } catch (error) {        this.currentNavView = 'boards'; // Track which nav item is active        this.isEditingProfile = false;

        likedNavBtn.onclick = function(e) {

            e.preventDefault();    

            showLikedPinsView();

        };    if (createBoardBtn) {            console.error('Error in PinterestBoards constructor:', error);

    }

            createBoardBtn.addEventListener('click', (e) => {

    if (followingNavBtn) {

        followingNavBtn.onclick = function(e) {            e.preventDefault();        }        this.isEditingProfile = false;        this.isSidebarOpen = false;

            e.preventDefault();

            showFollowingView();            createBoard();

        };

    }        });    }

    

    if (activityNavBtn) {        console.log('Create Board button listener added');

        activityNavBtn.onclick = function(e) {

            e.preventDefault();    }            this.isSidebarOpen = false;        

            showActivityView();

        };    

    }

        if (uploadPinBtn) {    init() {

    if (settingsNavBtn) {

        settingsNavBtn.onclick = function(e) {        uploadPinBtn.addEventListener('click', (e) => {

            e.preventDefault();

            showSettingsView();            e.preventDefault();        console.log('PinterestBoards init() called');                try {

        };

    }            uploadPin();

    

    if (logoutBtn) {        });        try {

        logoutBtn.onclick = function(e) {

            e.preventDefault();        console.log('Upload Pin button listener added');

            handleLogout();

        };    }            this.setupEventListeners();        try {            this.init();

    }

        

    console.log('All event listeners setup completed');

}    // Navigation buttons            this.loadUserProfile();



// Navigation functions    const boardsNavBtn = document.getElementById('boardsNavBtn');

function showBoardsView() {

    currentNavView = 'boards';    const pinsNavBtn = document.getElementById('pinsNavBtn');            this.setupMasonryLayout();            this.init();            console.log('PinterestBoards initialization completed');

    updateActiveNavigation('boardsNavBtn');

    loadBoardsView();    const likedNavBtn = document.getElementById('likedNavBtn');

}

    const followingNavBtn = document.getElementById('followingNavBtn');            this.setupResponsiveDesign();

function showPinsView() {

    currentNavView = 'pins';    const activityNavBtn = document.getElementById('activityNavBtn');

    updateActiveNavigation('pinsNavBtn');

    loadPinsView();    const settingsNavBtn = document.getElementById('settingsNavBtn');            console.log('PinterestBoards init() completed successfully');            console.log('PinterestBoards initialization completed');        } catch (error) {

}

    const logoutBtn = document.getElementById('logoutBtn');

function showLikedPinsView() {

    currentNavView = 'liked';            } catch (error) {

    updateActiveNavigation('likedNavBtn');

    const container = document.getElementById('masonryContainer');    if (boardsNavBtn) {

    if (container) {

        container.innerHTML = `        boardsNavBtn.addEventListener('click', (e) => {            console.error('Error in init():', error);        } catch (error) {            console.error('Error in PinterestBoards constructor:', error);

            <div class="feature-placeholder">

                <h3>❤️ Liked Pins</h3>            e.preventDefault();

                <p>Your liked pins will appear here.</p>

                <p><em>Feature coming soon...</em></p>            showBoardsView();        }

            </div>

        `;        });

    }

}        console.log('Boards nav button listener added');    }            console.error('Error in PinterestBoards constructor:', error);        }



function showFollowingView() {    }

    currentNavView = 'following';

    updateActiveNavigation('followingNavBtn');        

    loadFollowingView();

}    if (pinsNavBtn) {



function showActivityView() {        pinsNavBtn.addEventListener('click', (e) => {    setupEventListeners() {        }    }

    currentNavView = 'activity';

    updateActiveNavigation('activityNavBtn');            e.preventDefault();

    const container = document.getElementById('masonryContainer');

    if (container) {            showPinsView();        console.log('Setting up event listeners...');

        container.innerHTML = `

            <div class="feature-placeholder">        });

                <h3>🔔 Activity</h3>

                <p>Your recent activity will appear here.</p>        console.log('Pins nav button listener added');            }    

                <ul>

                    <li>Pin saves</li>    }

                    <li>Board updates</li>

                    <li>Follower activity</li>            try {

                    <li>Comments and likes</li>

                </ul>    if (likedNavBtn) {

                <p><em>Feature coming soon...</em></p>

            </div>        likedNavBtn.addEventListener('click', (e) => {            // Profile editing buttons        init() {

        `;

    }            e.preventDefault();

}

            showLikedPinsView();            const editBtn = document.getElementById('editProfileBtn');

function showSettingsView() {

    currentNavView = 'settings';        });

    updateActiveNavigation('settingsNavBtn');

    const container = document.getElementById('masonryContainer');        console.log('Liked pins nav button listener added');            const saveBtn = document.getElementById('saveProfileBtn');    init() {        console.log('PinterestBoards init() called');

    if (container) {

        container.innerHTML = `    }

            <div class="settings-view">

                <h3>⚙️ Settings</h3>                const cancelBtn = document.getElementById('cancelEditBtn');

                <div class="settings-section">

                    <h4>Account Settings</h4>    if (followingNavBtn) {

                    <div class="setting-item">

                        <label>Email Notifications</label>        followingNavBtn.addEventListener('click', (e) => {                    console.log('PinterestBoards init() called');        try {

                        <input type="checkbox" checked>

                    </div>            e.preventDefault();

                    <div class="setting-item">

                        <label>Privacy Settings</label>            showFollowingView();            if (editBtn) {

                        <select>

                            <option>Public</option>        });

                            <option>Private</option>

                        </select>        console.log('Following nav button listener added');                editBtn.addEventListener('click', (e) => {        try {            this.setupEventListeners();

                    </div>

                </div>    }

                <div class="settings-section">

                    <h4>Display Settings</h4>                        e.preventDefault();

                    <div class="setting-item">

                        <label>Theme</label>    if (activityNavBtn) {

                        <select>

                            <option>Light</option>        activityNavBtn.addEventListener('click', (e) => {                    this.toggleProfileEdit(true);            this.setupEventListeners();            this.loadUserProfile();

                            <option>Dark</option>

                            <option>Auto</option>            e.preventDefault();

                        </select>

                    </div>            showActivityView();                });

                </div>

                <button class="btn btn-primary" onclick="saveSettings()">Save Settings</button>        });

            </div>

        `;        console.log('Activity nav button listener added');            }            this.loadUserProfile();            this.setupMasonryLayout();

    }

}    }



function updateActiveNavigation(activeButtonId) {                

    // Remove active class from all navigation items

    const navItems = document.querySelectorAll('.profile-nav-item');    if (settingsNavBtn) {

    navItems.forEach(function(btn) {

        btn.classList.remove('active');        settingsNavBtn.addEventListener('click', (e) => {            if (saveBtn) {            this.setupMasonryLayout();            this.setupResponsiveDesign();

    });

                e.preventDefault();

    // Add active class to current button

    const activeBtn = document.getElementById(activeButtonId);            showSettingsView();                saveBtn.addEventListener('click', (e) => {

    if (activeBtn) {

        activeBtn.classList.add('active');        });

    }

}        console.log('Settings nav button listener added');                    e.preventDefault();            this.setupResponsiveDesign();            console.log('PinterestBoards init() completed successfully');



// Content loading functions    }

function loadBoardsView() {

    const container = document.getElementById('masonryContainer');                        this.saveProfile();

    if (!container) return;

        if (logoutBtn) {

    const token = localStorage.getItem('token') || localStorage.getItem('authToken');

    if (!token) {        logoutBtn.addEventListener('click', (e) => {                });            console.log('PinterestBoards init() completed successfully');        } catch (error) {

        window.location.href = 'login.html';

        return;            e.preventDefault();

    }

                handleLogout();            }

    container.innerHTML = '<div class="loading">Loading boards...</div>';

            });

    fetch('http://localhost:3002/api/boards', {

        headers: { 'Authorization': 'Bearer ' + token }        console.log('Logout button listener added');                    } catch (error) {            console.error('Error in init():', error);

    })

    .then(function(response) {    }

        return response.json();

    })                if (cancelBtn) {

    .then(function(data) {

        const boards = data.boards || [];    // Profile edit buttons

        container.innerHTML = '';

            const editBtn = document.getElementById('editProfileBtn');                cancelBtn.addEventListener('click', (e) => {            console.error('Error in init():', error);        }

        if (boards.length === 0) {

            container.innerHTML = `    if (editBtn) {

                <div class="no-content">

                    <h3>No boards yet</h3>        editBtn.addEventListener('click', (e) => {                    e.preventDefault();

                    <p>Create your first board to organize your pins!</p>

                    <button onclick="createBoard()" class="btn btn-primary">Create Board</button>            e.preventDefault();

                </div>

            `;            toggleProfileEdit(true);                    this.toggleProfileEdit(false);        }    }

            return;

        }        });

        

        boards.forEach(function(board) {        console.log('Edit profile button listener added');                });

            const boardElement = createBoardElement(board);

            container.appendChild(boardElement);    }

        });

    })                }    }    

    .catch(function(error) {

        console.error('Error loading boards:', error);    // View toggle buttons

        container.innerHTML = '<div class="error">Error loading boards</div>';

    });    const viewButtons = document.querySelectorAll('.view-btn');            

}

    viewButtons.forEach(button => {

function loadPinsView() {

    const container = document.getElementById('masonryContainer');        button.addEventListener('click', (e) => {            // Main action buttons        setupEventListeners() {

    if (!container) return;

                e.preventDefault();

    const token = localStorage.getItem('token') || localStorage.getItem('authToken');

    if (!token) {            const view = button.getAttribute('data-view');            const createBoardBtn = document.getElementById('createBoardBtn');

        window.location.href = 'login.html';

        return;            switchView(view);

    }

            });            const uploadPinBtn = document.getElementById('uploadPinBtn');    setupEventListeners() {        console.log('Setting up event listeners...');

    container.innerHTML = '<div class="loading">Loading pins...</div>';

        });

    fetch('http://localhost:3002/api/pins/user', {

        headers: { 'Authorization': 'Bearer ' + token }                

    })

    .then(function(response) {    // Search functionality

        return response.json();

    })    const searchInput = document.getElementById('searchInput');            if (createBoardBtn) {        console.log('Setting up event listeners...');        

    .then(function(data) {

        const pins = data.pins || [];    if (searchInput) {

        container.innerHTML = '';

                searchInput.addEventListener('input', (e) => {                createBoardBtn.addEventListener('click', (e) => {

        if (pins.length === 0) {

            container.innerHTML = `            handleSearch(e.target.value);

                <div class="no-content">

                    <h3>No pins yet</h3>        });                    e.preventDefault();                try {

                    <p>Upload your first pin to get started!</p>

                    <button onclick="uploadPin()" class="btn btn-primary">Upload Pin</button>    }

                </div>

            `;                        this.createBoard();

            return;

        }    console.log('All event listeners setup completed');

        

        pins.forEach(function(pin) {}                });        try {            // Profile editing

            const pinElement = createPinElement(pin);

            container.appendChild(pinElement);

        });

    })// Navigation View Functions            }

    .catch(function(error) {

        console.error('Error loading pins:', error);function showBoardsView() {

        container.innerHTML = '<div class="error">Error loading pins</div>';

    });    console.log('Switching to boards view');                        // Profile editing            const editBtn = document.getElementById('editProfileBtn');

}

    currentNavView = 'boards';

function loadFollowingView() {

    const container = document.getElementById('masonryContainer');    updateActiveNavigation('boardsNavBtn');            if (uploadPinBtn) {

    if (!container) return;

        loadBoardsView();

    const token = localStorage.getItem('token') || localStorage.getItem('authToken');

    if (!token) {}                uploadPinBtn.addEventListener('click', (e) => {            const editBtn = document.getElementById('editProfileBtn');            const saveBtn = document.getElementById('saveProfileBtn');

        window.location.href = 'login.html';

        return;

    }

    function showPinsView() {                    e.preventDefault();

    fetch('http://localhost:3002/api/auth/profile', {

        headers: { 'Authorization': 'Bearer ' + token }    console.log('Switching to pins view');

    })

    .then(function(response) {    currentNavView = 'pins';                    this.uploadPin();            const saveBtn = document.getElementById('saveProfileBtn');            const cancelBtn = document.getElementById('cancelEditBtn');

        return response.json();

    })    updateActiveNavigation('pinsNavBtn');

    .then(function(userData) {

        const following = userData.following || [];    loadPinsView();                });

        

        let followingHTML = '<div class="following-view"><h3>👥 Following (' + following.length + ')</h3>';}

        

        if (following.length === 0) {            }            const cancelBtn = document.getElementById('cancelEditBtn');            

            followingHTML += '<p>You are not following anyone yet.</p>';

        } else {function showLikedPinsView() {

            following.forEach(function(user) {

                followingHTML += `    console.log('Switching to liked pins view');            

                    <div class="user-card">

                        <img src="${user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face'}" alt="${user.name}" class="user-avatar">    currentNavView = 'liked';

                        <div class="user-info">

                            <h4>${user.name}</h4>    updateActiveNavigation('likedNavBtn');            // Navigation buttons                        console.log('Profile buttons found:', { editBtn: !!editBtn, saveBtn: !!saveBtn, cancelBtn: !!cancelBtn });

                            <p>@${user.username}</p>

                        </div>    loadLikedPinsView();

                    </div>

                `;}            const boardsNavBtn = document.getElementById('boardsNavBtn');

            });

        }

        

        followingHTML += '</div>';function showFollowingView() {            const pinsNavBtn = document.getElementById('pinsNavBtn');            console.log('Profile buttons found:', { editBtn: !!editBtn, saveBtn: !!saveBtn, cancelBtn: !!cancelBtn });            

        container.innerHTML = followingHTML;

    })    console.log('Switching to following view');

    .catch(function(error) {

        console.error('Error loading following:', error);    currentNavView = 'following';            const likedNavBtn = document.getElementById('likedNavBtn');

        container.innerHTML = '<div class="error">Error loading following</div>';

    });    updateActiveNavigation('followingNavBtn');

}

    loadFollowingView();            const followingNavBtn = document.getElementById('followingNavBtn');                        if (editBtn) {

// Element creation functions

function createBoardElement(board) {}

    const div = document.createElement('div');

    div.className = 'inspoSphere-card board-card';            const activityNavBtn = document.getElementById('activityNavBtn');

    div.innerHTML = `

        <div class="card-image">function showActivityView() {

            <img src="${board.coverImage || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop'}" 

                 alt="${board.title}" loading="lazy">    console.log('Switching to activity view');            const settingsNavBtn = document.getElementById('settingsNavBtn');            if (editBtn) {                editBtn.addEventListener('click', (e) => {

            <div class="card-overlay">

                <button class="card-action-btn save-btn">💾</button>    currentNavView = 'activity';

                <button class="card-action-btn share-btn">🔗</button>

                <button class="card-action-btn more-btn">⋯</button>    updateActiveNavigation('activityNavBtn');            const logoutBtn = document.getElementById('logoutBtn');

            </div>

        </div>    loadActivityView();

        <div class="card-content">

            <h3 class="card-title">${board.title}</h3>}                            editBtn.addEventListener('click', (e) => {                    console.log('Edit button clicked');

            <p class="card-description">${board.description || ''}</p>

            <div class="card-stats">

                <span class="pin-count">${(board.pins && board.pins.length) || 0} pins</span>

            </div>function showSettingsView() {            if (boardsNavBtn) {

        </div>

    `;    console.log('Switching to settings view');

    

    // Add click handler    currentNavView = 'settings';                boardsNavBtn.addEventListener('click', (e) => {                    console.log('Edit button clicked');                    e.preventDefault();

    div.onclick = function() {

        window.location.href = 'board-detail.html?id=' + board._id;    updateActiveNavigation('settingsNavBtn');

    };

        loadSettingsView();                    e.preventDefault();

    return div;

}}



function createPinElement(pin) {                    this.showBoardsView();                    e.preventDefault();                    try {

    const div = document.createElement('div');

    div.className = 'inspoSphere-card pin-card';function updateActiveNavigation(activeButtonId) {

    

    let tagsHTML = '';    // Remove active class from all navigation items                });

    if (pin.tags && pin.tags.length > 0) {

        tagsHTML = '<div class="card-tags">';    document.querySelectorAll('.profile-nav-item').forEach(btn => {

        pin.tags.forEach(function(tag) {

            tagsHTML += '<span class="tag">#' + tag + '</span>';        btn.classList.remove('active');            }                    try {                        this.toggleProfileEdit(true);

        });

        tagsHTML += '</div>';    });

    }

                    

    div.innerHTML = `

        <div class="card-image">    // Add active class to current button

            <img src="${pin.imageUrl}" alt="${pin.title}" loading="lazy">

            <div class="card-overlay">    const activeBtn = document.getElementById(activeButtonId);            if (pinsNavBtn) {                        this.toggleProfileEdit(true);                    } catch (error) {

                <button class="card-action-btn save-btn">💾</button>

                <button class="card-action-btn share-btn">🔗</button>    if (activeBtn) {

                <button class="card-action-btn more-btn">⋯</button>

            </div>        activeBtn.classList.add('active');                pinsNavBtn.addEventListener('click', (e) => {

        </div>

        <div class="card-content">    }

            <h4 class="card-title">${pin.title}</h4>

            <p class="card-description">${pin.description || ''}</p>}                    e.preventDefault();                    } catch (error) {                        console.error('Error in edit button handler:', error);

            ${tagsHTML}

        </div>

    `;

    // Content Loading Functions                    this.showPinsView();

    return div;

}async function loadBoardsView() {



// Modal functions    const container = document.getElementById('masonryContainer');                });                        console.error('Error in edit button handler:', error);                    }

function createBoard() {

    const modalHTML = `    if (!container) return;

        <div class="modal-overlay" onclick="closeModal(event)">

            <div class="modal-content" onclick="event.stopPropagation()">                }

                <div class="modal-header">

                    <h2>Create Board</h2>    try {

                    <button class="modal-close" onclick="closeModal()">&times;</button>

                </div>        const token = localStorage.getItem('token') || localStorage.getItem('authToken');                                }                });

                <div class="modal-body">

                    <form id="createBoardForm">        if (!token) {

                        <div class="form-group">

                            <label for="boardTitle">Board Title *</label>            window.location.href = 'login.html';            if (likedNavBtn) {

                            <input type="text" id="boardTitle" name="title" required placeholder="Enter board title">

                        </div>            return;

                        <div class="form-group">

                            <label for="boardDescription">Description</label>        }                likedNavBtn.addEventListener('click', (e) => {                });                console.log('Edit button listener added');

                            <textarea id="boardDescription" name="description" placeholder="What's your board about?" rows="3"></textarea>

                        </div>        

                        <div class="form-group">

                            <label for="boardPrivacy">Privacy</label>        container.innerHTML = '<div class="loading">Loading boards...</div>';                    e.preventDefault();

                            <select id="boardPrivacy" name="isPrivate">

                                <option value="false">Public</option>        

                                <option value="true">Private</option>

                            </select>        const response = await fetch('http://localhost:3002/api/boards', {                    this.showLikedPinsView();            }            }

                        </div>

                    </form>            headers: { 'Authorization': `Bearer ${token}` }

                </div>

                <div class="modal-footer">        });                });

                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>

                    <button type="button" class="btn btn-primary" onclick="handleCreateBoard()">Create Board</button>        

                </div>

            </div>        if (response.ok) {            }                        

        </div>

    `;            const data = await response.json();

    

    document.body.insertAdjacentHTML('beforeend', modalHTML);            const boards = data.boards || [];            

    

    // Focus on title input            

    setTimeout(function() {

        const titleInput = document.getElementById('boardTitle');            container.innerHTML = '';            if (followingNavBtn) {            if (saveBtn) {            if (saveBtn) {

        if (titleInput) titleInput.focus();

    }, 100);            

}

            if (boards.length === 0) {                followingNavBtn.addEventListener('click', (e) => {

function uploadPin() {

    const modalHTML = `                container.innerHTML = `

        <div class="modal-overlay" onclick="closeModal(event)">

            <div class="modal-content" onclick="event.stopPropagation()">                    <div class="no-content">                    e.preventDefault();                saveBtn.addEventListener('click', (e) => {                saveBtn.addEventListener('click', (e) => {

                <div class="modal-header">

                    <h2>Upload Pin</h2>                        <h3>No boards yet</h3>

                    <button class="modal-close" onclick="closeModal()">&times;</button>

                </div>                        <p>Create your first board to organize your pins!</p>                    this.showFollowingView();

                <div class="modal-body">

                    <form id="uploadPinForm">                        <button onclick="createBoard()" class="btn btn-primary">Create Board</button>

                        <div class="form-group">

                            <label for="pinImageInput">Image *</label>                    </div>                });                    console.log('Save button clicked');                    console.log('Save button clicked');

                            <input type="file" id="pinImageInput" accept="image/*" required>

                            <div class="file-upload-hint">Choose an image file (JPEG, PNG, GIF)</div>                `;

                        </div>

                        <div class="form-group">                return;            }

                            <label for="pinTitle">Title *</label>

                            <input type="text" id="pinTitle" name="title" required placeholder="Enter pin title">            }

                        </div>

                        <div class="form-group">                                            e.preventDefault();                    e.preventDefault();

                            <label for="pinDescription">Description</label>

                            <textarea id="pinDescription" name="description" placeholder="Tell everyone what your Pin is about" rows="3"></textarea>            boards.forEach(board => {

                        </div>

                        <div class="form-group">                const boardElement = createBoardElement(board);            if (activityNavBtn) {

                            <label for="pinBoard">Board *</label>

                            <select id="pinBoard" name="boardId" required>                container.appendChild(boardElement);

                                <option value="">Select a board...</option>

                            </select>            });                activityNavBtn.addEventListener('click', (e) => {                    try {                    try {

                        </div>

                        <div class="form-group">            

                            <label for="pinTags">Tags</label>

                            <input type="text" id="pinTags" name="tags" placeholder="Add tags separated by commas">        } else {                    e.preventDefault();

                        </div>

                    </form>            console.error('Failed to load boards');

                </div>

                <div class="modal-footer">            container.innerHTML = '<div class="error">Failed to load boards</div>';                    this.showActivityView();                        this.saveProfile();                        this.saveProfile();

                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>

                    <button type="button" class="btn btn-primary" onclick="handleCreatePin()">Upload Pin</button>        }

                </div>

            </div>    } catch (error) {                });

        </div>

    `;        console.error('Error loading boards:', error);

    

    document.body.insertAdjacentHTML('beforeend', modalHTML);        container.innerHTML = '<div class="error">Error loading boards</div>';            }                    } catch (error) {                    } catch (error) {

    

    // Load boards for selection    }

    loadBoardsForPinSelection();

    }            

    // Focus on image input

    setTimeout(function() {

        const imageInput = document.getElementById('pinImageInput');

        if (imageInput) imageInput.focus();async function loadPinsView() {            if (settingsNavBtn) {                        console.error('Error in save button handler:', error);                        console.error('Error in save button handler:', error);

    }, 100);

}    const container = document.getElementById('masonryContainer');



function closeModal(event) {    if (!container) return;                settingsNavBtn.addEventListener('click', (e) => {

    if (event && event.target === event.currentTarget) {

        const modal = document.querySelector('.modal-overlay');    

        if (modal) modal.remove();

    } else if (!event) {    try {                    e.preventDefault();                    }                    }

        const modal = document.querySelector('.modal-overlay');

        if (modal) modal.remove();        const token = localStorage.getItem('token') || localStorage.getItem('authToken');

    }

}        if (!token) {                    this.showSettingsView();



function handleCreateBoard() {            window.location.href = 'login.html';

    const title = document.getElementById('boardTitle').value;

    const description = document.getElementById('boardDescription').value;            return;                });                });                });

    const isPrivate = document.getElementById('boardPrivacy').value === 'true';

            }

    if (!title.trim()) {

        showToast('Please enter a board title', 'error');                    }

        return;

    }        container.innerHTML = '<div class="loading">Loading pins...</div>';

    

    const token = localStorage.getItem('token') || localStorage.getItem('authToken');                                }                console.log('Save button listener added');

    if (!token) {

        window.location.href = 'login.html';        const response = await fetch('http://localhost:3002/api/pins/user', {

        return;

    }            headers: { 'Authorization': `Bearer ${token}` }            if (logoutBtn) {

    

    fetch('http://localhost:3002/api/boards', {        });

        method: 'POST',

        headers: {                        logoutBtn.addEventListener('click', (e) => {                        }

            'Authorization': 'Bearer ' + token,

            'Content-Type': 'application/json'        if (response.ok) {

        },

        body: JSON.stringify({            const data = await response.json();                    e.preventDefault();

            title: title.trim(),

            description: description.trim(),            const pins = data.pins || [];

            isPrivate: isPrivate

        })                                this.handleLogout();            if (cancelBtn) {            

    })

    .then(function(response) {            container.innerHTML = '';

        if (response.ok) {

            closeModal();                            });

            showToast('Board created successfully!', 'success');

                        if (pins.length === 0) {

            if (currentNavView === 'boards') {

                loadBoardsView();                container.innerHTML = `            }                cancelBtn.addEventListener('click', (e) => {            if (cancelBtn) {

            }

        } else {                    <div class="no-content">

            return response.json().then(function(errorData) {

                throw new Error(errorData.message || 'Failed to create board');                        <h3>No pins yet</h3>            

            });

        }                        <p>Upload your first pin to get started!</p>

    })

    .catch(function(error) {                        <button onclick="uploadPin()" class="btn btn-primary">Upload Pin</button>            // Sidebar toggle                    console.log('Cancel button clicked');                cancelBtn.addEventListener('click', (e) => {

        console.error('Error creating board:', error);

        showToast('Error creating board. Please try again.', 'error');                    </div>

    });

}                `;            const sidebarToggle = document.getElementById('sidebarToggle');



function handleCreatePin() {                return;

    const title = document.getElementById('pinTitle').value;

    const description = document.getElementById('pinDescription').value;            }            if (sidebarToggle) {                    e.preventDefault();                    console.log('Cancel button clicked');

    const boardId = document.getElementById('pinBoard').value;

    const tags = document.getElementById('pinTags').value;            

    const imageFile = document.getElementById('pinImageInput').files[0];

                pins.forEach(pin => {                sidebarToggle.addEventListener('click', () => {

    if (!title.trim() || !boardId || !imageFile) {

        showToast('Please fill in all required fields', 'error');                const pinElement = createPinElement(pin);

        return;

    }                container.appendChild(pinElement);                    this.toggleSidebar();                    try {                    e.preventDefault();

    

    const token = localStorage.getItem('token') || localStorage.getItem('authToken');            });

    if (!token) {

        window.location.href = 'login.html';                            });

        return;

    }        } else {

    

    // For demo purposes, use a placeholder image URL            console.error('Failed to load pins');            }                        this.toggleProfileEdit(false);                    try {

    const imageUrl = 'https://images.unsplash.com/photo-' + Date.now() + '?w=300&h=400&fit=crop';

                container.innerHTML = '<div class="error">Failed to load pins</div>';

    const tagsArray = tags ? tags.split(',').map(function(tag) {

        return tag.trim();        }            

    }).filter(function(tag) {

        return tag;    } catch (error) {

    }) : [];

            console.error('Error loading pins:', error);            // View toggle buttons                    } catch (error) {                        this.toggleProfileEdit(false);

    const pinData = {

        title: title.trim(),        container.innerHTML = '<div class="error">Error loading pins</div>';

        description: description.trim(),

        imageUrl: imageUrl,    }            const toggleButtons = document.querySelectorAll('.view-btn');

        tags: tagsArray

    };}

    

    fetch('http://localhost:3002/api/pins/boards/' + boardId + '/pins', {            toggleButtons.forEach(button => {                        console.error('Error in cancel button handler:', error);                    } catch (error) {

        method: 'POST',

        headers: {function loadLikedPinsView() {

            'Authorization': 'Bearer ' + token,

            'Content-Type': 'application/json'    const container = document.getElementById('masonryContainer');                button.addEventListener('click', (e) => {

        },

        body: JSON.stringify(pinData)    if (!container) return;

    })

    .then(function(response) {                        e.preventDefault();                    }                        console.error('Error in cancel button handler:', error);

        if (response.ok) {

            closeModal();    container.innerHTML = `

            showToast('Pin created successfully!', 'success');

                    <div class="feature-placeholder">                    const view = button.getAttribute('data-view');

            if (currentNavView === 'boards') {

                loadBoardsView();            <h3>❤️ Liked Pins</h3>

            } else if (currentNavView === 'pins') {

                loadPinsView();            <p>Your liked pins will appear here.</p>                    if (view) {                });                    }

            }

        } else {            <p><em>Feature coming soon...</em></p>

            return response.json().then(function(errorData) {

                throw new Error(errorData.message || 'Failed to create pin');        </div>                        this.switchView(view);

            });

        }    `;

    })

    .catch(function(error) {}                    }            }                });

        console.error('Error creating pin:', error);

        showToast('Error creating pin. Please try again.', 'error');

    });

}async function loadFollowingView() {                });



function loadBoardsForPinSelection() {    const container = document.getElementById('masonryContainer');

    const select = document.getElementById('pinBoard');

    if (!select) return;    if (!container) return;            });                            console.log('Cancel button listener added');

    

    const token = localStorage.getItem('token') || localStorage.getItem('authToken');    

    

    fetch('http://localhost:3002/api/boards', {    try {            

        headers: { 'Authorization': 'Bearer ' + token }

    })        const token = localStorage.getItem('token') || localStorage.getItem('authToken');

    .then(function(response) {

        return response.json();        if (!token) {            // Search functionality            // Navigation buttons            }

    })

    .then(function(data) {            window.location.href = 'login.html';

        const boards = data.boards || [];

                    return;            const searchInput = document.getElementById('searchInput');

        select.innerHTML = '<option value="">Select a board...</option>';

        boards.forEach(function(board) {        }

            const option = document.createElement('option');

            option.value = board._id;                    if (searchInput) {            const boardsNavBtn = document.getElementById('boardsNavBtn');            

            option.textContent = board.title;

            select.appendChild(option);        const response = await fetch('http://localhost:3002/api/auth/profile', {

        });

    })            headers: { 'Authorization': `Bearer ${token}` }                searchInput.addEventListener('input', (e) => {

    .catch(function(error) {

        console.error('Error loading boards:', error);        });

        select.innerHTML = '<option value="">Error loading boards</option>';

    });                            this.handleSearch(e.target.value);            const pinsNavBtn = document.getElementById('pinsNavBtn');            // Quick actions

}

        if (response.ok) {

// Utility functions

function handleLogout() {            const userData = await response.json();                });

    if (confirm('Are you sure you want to logout?')) {

        localStorage.removeItem('token');            const following = userData.following || [];

        localStorage.removeItem('authToken');

        localStorage.removeItem('user');                        }                        const createBoardBtn = document.getElementById('createBoardBtn');

        showToast('Logged out successfully', 'success');

                    container.innerHTML = `

        setTimeout(function() {

            window.location.href = 'login.html';                <div class="following-view">            

        }, 1000);

    }                    <h3>👥 Following (${following.length})</h3>

}

                    ${following.length === 0 ?             console.log('Event listeners setup completed');            if (boardsNavBtn) {            const uploadPinBtn = document.getElementById('uploadPinBtn');

function saveSettings() {

    showToast('Settings saved successfully!', 'success');                        '<p>You are not following anyone yet.</p>' : 

}

                        following.map(user => `        } catch (error) {

function showToast(message, type) {

    type = type || 'info';                            <div class="user-card">

    

    // Remove existing toast                                <img src="${user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face'}" alt="${user.name}" class="user-avatar">            console.error('Error setting up event listeners:', error);                boardsNavBtn.addEventListener('click', (e) => {            

    const existingToast = document.querySelector('.toast');

    if (existingToast) {                                <div class="user-info">

        existingToast.remove();

    }                                    <h4>${user.name}</h4>        }

    

    const toast = document.createElement('div');                                    <p>@${user.username}</p>

    toast.className = 'toast toast-' + type;

                                    </div>    }                    e.preventDefault();            console.log('Quick action buttons found:', { createBoardBtn: !!createBoardBtn, uploadPinBtn: !!uploadPinBtn });

    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';

                                </div>

    toast.innerHTML = `

        <div class="toast-content">                        `).join('')    

            <span class="toast-icon">${icon}</span>

            <span class="toast-message">${message}</span>                    }

        </div>

    `;                </div>    // Navigation View Functions                    this.showBoardsView();            

    

    document.body.appendChild(toast);            `;

    

    // Show toast with animation        } else {    showBoardsView() {

    setTimeout(function() {

        toast.classList.add('active');            container.innerHTML = '<div class="error">Failed to load following</div>';

    }, 10);

            }        console.log('Switching to boards view');                });            if (createBoardBtn) {

    // Auto hide toast after 3 seconds

    setTimeout(function() {    } catch (error) {

        toast.classList.remove('active');

        setTimeout(function() {        console.error('Error loading following:', error);        this.currentNavView = 'boards';

            toast.remove();

        }, 300);        container.innerHTML = '<div class="error">Error loading following</div>';

    }, 3000);

}    }        this.updateActiveNavigation('boardsNavBtn');            }                createBoardBtn.addEventListener('click', (e) => {



function loadUserProfile() {}

    const token = localStorage.getItem('token') || localStorage.getItem('authToken');

    if (!token) {        

        console.error('No token found, redirecting to login');

        window.location.href = 'login.html';function loadActivityView() {

        return;

    }    const container = document.getElementById('masonryContainer');        const container = document.getElementById('masonryContainer');                                console.log('Create Board button clicked');

    

    fetch('http://localhost:3002/api/auth/profile', {    if (!container) return;

        headers: {

            'Authorization': 'Bearer ' + token            if (container) {

        }

    })    container.innerHTML = `

    .then(function(response) {

        if (response.ok) {        <div class="feature-placeholder">            this.loadBoardsView(container);            if (pinsNavBtn) {                    e.preventDefault();

            return response.json();

        } else {            <h3>🔔 Activity</h3>

            throw new Error('Failed to load profile');

        }            <p>Your recent activity will appear here.</p>        }

    })

    .then(function(userData) {            <ul>

        console.log('User profile loaded:', userData);

        updateProfileDisplay(userData);                <li>Pin saves</li>    }                pinsNavBtn.addEventListener('click', (e) => {                    try {

    })

    .catch(function(error) {                <li>Board updates</li>

        console.error('Error loading user profile:', error);

        if (error.message.includes('401') || error.message.includes('Unauthorized')) {                <li>Follower activity</li>    

            localStorage.removeItem('token');

            localStorage.removeItem('authToken');                <li>Comments and likes</li>

            window.location.href = 'login.html';

        }            </ul>    showPinsView() {                    e.preventDefault();                        this.createBoard();

    });

}            <p><em>Feature coming soon...</em></p>



function updateProfileDisplay(userData) {        </div>        console.log('Switching to pins view');

    const profileName = document.getElementById('profileNameDisplay');

    const profileUsername = document.getElementById('profileUsernameDisplay');    `;

    const profileBio = document.getElementById('profileBioDisplay');

    const profileAvatar = document.getElementById('profileAvatarDisplay');}        this.currentNavView = 'pins';                    this.showPinsView();                    } catch (error) {

    

    if (profileName) profileName.textContent = userData.name || 'User Name';

    if (profileUsername) profileUsername.textContent = '@' + (userData.username || 'username');

    if (profileBio) profileBio.textContent = userData.bio || 'Bio not set';function loadSettingsView() {        this.updateActiveNavigation('pinsNavBtn');

    if (profileAvatar) {

        profileAvatar.textContent = userData.name ? userData.name.charAt(0).toUpperCase() : 'U';    const container = document.getElementById('masonryContainer');

    }

        if (!container) return;                        });                        console.error('Error in create board handler:', error);

    console.log('Profile display updated successfully');

}    



console.log('InspoSphere Boards script loaded successfully');    container.innerHTML = `        const container = document.getElementById('masonryContainer');

        <div class="settings-view">

            <h3>⚙️ Settings</h3>        if (container) {            }                        alert('Error creating board: ' + error.message);

            <div class="settings-section">

                <h4>Account Settings</h4>            this.loadPinsView(container);

                <div class="setting-item">

                    <label>Email Notifications</label>        }                                }

                    <input type="checkbox" checked>

                </div>    }

                <div class="setting-item">

                    <label>Privacy Settings</label>                // Create Board button                });

                    <select>

                        <option>Public</option>    showLikedPinsView() {

                        <option>Private</option>

                    </select>        console.log('Switching to liked pins view');            const createBoardBtn = document.getElementById('createBoardBtn');                console.log('Create Board button listener added');

                </div>

            </div>        this.currentNavView = 'liked';

            <div class="settings-section">

                <h4>Display Settings</h4>        this.updateActiveNavigation('likedNavBtn');            if (createBoardBtn) {            }

                <div class="setting-item">

                    <label>Theme</label>        

                    <select>

                        <option>Light</option>        const container = document.getElementById('masonryContainer');                createBoardBtn.addEventListener('click', (e) => {            

                        <option>Dark</option>

                        <option>Auto</option>        if (container) {

                    </select>

                </div>            this.loadLikedPinsView(container);                    e.preventDefault();            if (uploadPinBtn) {

            </div>

            <button class="btn btn-primary" onclick="saveSettings()">Save Settings</button>        }

        </div>

    `;    }                    this.createBoard();                uploadPinBtn.addEventListener('click', (e) => {

}

    

// Element Creation Functions

function createBoardElement(board) {    showFollowingView() {                });                    console.log('Upload Pin button clicked');

    const div = document.createElement('div');

    div.className = 'inspoSphere-card board-card';        console.log('Switching to following view');

    div.innerHTML = `

        <div class="card-image">        this.currentNavView = 'following';            }                    e.preventDefault();

            <img src="${board.coverImage || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop'}" 

                 alt="${board.title}" loading="lazy">        this.updateActiveNavigation('followingNavBtn');

            <div class="card-overlay">

                <button class="card-action-btn save-btn">💾</button>                                        try {

                <button class="card-action-btn share-btn">🔗</button>

                <button class="card-action-btn more-btn">⋯</button>        const container = document.getElementById('masonryContainer');

            </div>

        </div>        if (container) {            // Upload Pin button                          this.uploadPin();

        <div class="card-content">

            <h3 class="card-title">${board.title}</h3>            this.loadFollowingView(container);

            <p class="card-description">${board.description || ''}</p>

            <div class="card-stats">        }            const uploadPinBtn = document.getElementById('uploadPinBtn');                    } catch (error) {

                <span class="pin-count">${board.pins?.length || 0} pins</span>

            </div>    }

        </div>

    `;                if (uploadPinBtn) {                        console.error('Error in upload pin handler:', error);

    

    // Add click handler to view board details    showActivityView() {

    div.addEventListener('click', () => {

        window.location.href = `board-detail.html?id=${board._id}`;        console.log('Switching to activity view');                uploadPinBtn.addEventListener('click', (e) => {                        alert('Error uploading pin: ' + error.message);

    });

            this.currentNavView = 'activity';

    return div;

}        this.updateActiveNavigation('activityNavBtn');                    e.preventDefault();                    }



function createPinElement(pin) {        

    const div = document.createElement('div');

    div.className = 'inspoSphere-card pin-card';        const container = document.getElementById('masonryContainer');                    this.uploadPin();                });

    div.innerHTML = `

        <div class="card-image">        if (container) {

            <img src="${pin.imageUrl}" alt="${pin.title}" loading="lazy">

            <div class="card-overlay">            this.loadActivityView(container);                });                console.log('Upload Pin button listener added');

                <button class="card-action-btn save-btn">💾</button>

                <button class="card-action-btn share-btn">🔗</button>        }

                <button class="card-action-btn more-btn">⋯</button>

            </div>    }            }            }

        </div>

        <div class="card-content">    

            <h4 class="card-title">${pin.title}</h4>

            <p class="card-description">${pin.description || ''}</p>    showSettingsView() {                        

            ${pin.tags && pin.tags.length > 0 ? `

                <div class="card-tags">        console.log('Switching to settings view');

                    ${pin.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}

                </div>        this.currentNavView = 'settings';            // Sidebar toggle            // View controls

            ` : ''}

        </div>        this.updateActiveNavigation('settingsNavBtn');

    `;

                        const sidebarToggle = document.getElementById('sidebarToggle');            const viewBtns = document.querySelectorAll('.view-btn');

    return div;

}        const container = document.getElementById('masonryContainer');



// Modal Functions        if (container) {            if (sidebarToggle) {            console.log('View buttons found:', viewBtns.length);

function createBoard() {

    const modalHTML = `            this.loadSettingsView(container);

        <div class="modal-overlay" onclick="closeModal(event)">

            <div class="modal-content" onclick="event.stopPropagation()">        }                sidebarToggle.addEventListener('click', () => {            viewBtns.forEach(btn => {

                <div class="modal-header">

                    <h2>Create Board</h2>    }

                    <button class="modal-close" onclick="closeModal()">&times;</button>

                </div>                        this.toggleSidebar();                btn.addEventListener('click', (e) => {

                <div class="modal-body">

                    <form id="createBoardForm">    updateActiveNavigation(activeButtonId) {

                        <div class="form-group">

                            <label for="boardTitle">Board Title *</label>        // Remove active class from all navigation items                });                    const view = e.target.getAttribute('data-view');

                            <input type="text" id="boardTitle" name="title" required placeholder="Enter board title">

                        </div>        document.querySelectorAll('.profile-nav-item').forEach(btn => {

                        <div class="form-group">

                            <label for="boardDescription">Description</label>            btn.classList.remove('active');            }                    console.log('View button clicked:', view);

                            <textarea id="boardDescription" name="description" placeholder="What's your board about?" rows="3"></textarea>

                        </div>        });

                        <div class="form-group">

                            <label for="boardPrivacy">Privacy</label>                                        try {

                            <select id="boardPrivacy" name="isPrivate">

                                <option value="false">Public</option>        // Add active class to current button

                                <option value="true">Private</option>

                            </select>        const activeBtn = document.getElementById(activeButtonId);            // View toggle buttons                        this.changeView(view);

                        </div>

                    </form>        if (activeBtn) {

                </div>

                <div class="modal-footer">            activeBtn.classList.add('active');            const toggleButtons = document.querySelectorAll('.view-toggle button');                    } catch (error) {

                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>

                    <button type="button" class="btn btn-primary" onclick="handleCreateBoard()">Create Board</button>        }

                </div>

            </div>    }            toggleButtons.forEach(button => {                        console.error('Error changing view:', error);

        </div>

    `;    

    

    document.body.insertAdjacentHTML('beforeend', modalHTML);    // Content Loading Functions                button.addEventListener('click', (e) => {                    }

    

    // Focus on title input    async loadBoardsView(container) {

    setTimeout(() => {

        document.getElementById('boardTitle')?.focus();        try {                    e.preventDefault();                });

    }, 100);

}            const token = localStorage.getItem('token') || localStorage.getItem('authToken');



function uploadPin() {            if (!token) {                    const view = button.getAttribute('data-view');            });

    const modalHTML = `

        <div class="modal-overlay" onclick="closeModal(event)">                window.location.href = 'login.html';

            <div class="modal-content" onclick="event.stopPropagation()">

                <div class="modal-header">                return;                    if (view) {            

                    <h2>Upload Pin</h2>

                    <button class="modal-close" onclick="closeModal()">&times;</button>            }

                </div>

                <div class="modal-body">                                    this.switchView(view);            // Navigation items

                    <form id="uploadPinForm">

                        <div class="form-group">            container.innerHTML = '<div class="loading">Loading boards...</div>';

                            <label for="pinImageInput">Image *</label>

                            <input type="file" id="pinImageInput" accept="image/*" required>                                }            const navItems = document.querySelectorAll('.profile-nav-item');

                            <div class="file-upload-hint">Choose an image file (JPEG, PNG, GIF)</div>

                        </div>            const response = await fetch('http://localhost:3002/api/boards', {

                        <div class="form-group">

                            <label for="pinTitle">Title *</label>                headers: { 'Authorization': `Bearer ${token}` }                });            console.log('Navigation items found:', navItems.length);

                            <input type="text" id="pinTitle" name="title" required placeholder="Enter pin title">

                        </div>            });

                        <div class="form-group">

                            <label for="pinDescription">Description</label>                        });            navItems.forEach((item, index) => {

                            <textarea id="pinDescription" name="description" placeholder="Tell everyone what your Pin is about" rows="3"></textarea>

                        </div>            if (response.ok) {

                        <div class="form-group">

                            <label for="pinBoard">Board *</label>                const data = await response.json();                            console.log(`Nav item ${index}:`, item.getAttribute('data-view'));

                            <select id="pinBoard" name="boardId" required>

                                <option value="">Select a board...</option>                const boards = data.boards || [];

                            </select>

                        </div>                            // Search functionality                item.addEventListener('click', (e) => {

                        <div class="form-group">

                            <label for="pinTags">Tags</label>                container.innerHTML = '';

                            <input type="text" id="pinTags" name="tags" placeholder="Add tags separated by commas">

                        </div>                            const searchInput = document.getElementById('searchInput');                    e.preventDefault();

                    </form>

                </div>                if (boards.length === 0) {

                <div class="modal-footer">

                    <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>                    container.innerHTML = `            if (searchInput) {                    const view = e.currentTarget.getAttribute('data-view');

                    <button type="button" class="btn btn-primary" onclick="handleCreatePin()">Upload Pin</button>

                </div>                        <div class="no-content">

            </div>

        </div>                            <h3>No boards yet</h3>                searchInput.addEventListener('input', (e) => {                    console.log('Navigation item clicked:', view);

    `;

                                <p>Create your first board to organize your pins!</p>

    document.body.insertAdjacentHTML('beforeend', modalHTML);

                                <button onclick="pinterestBoards.createBoard()" class="btn btn-primary">Create Board</button>                    this.handleSearch(e.target.value);                    try {

    // Load boards for selection

    loadBoardsForPinSelection();                        </div>

    

    // Focus on image input                    `;                });                        this.switchNavView(view);

    setTimeout(() => {

        document.getElementById('pinImageInput')?.focus();                    return;

    }, 100);

}                }            }                    } catch (error) {



function closeModal(event) {                

    if (event && event.target === event.currentTarget) {

        // Only close if clicked on overlay                boards.forEach(board => {                                    console.error('Error switching nav view:', error);

        const modal = document.querySelector('.modal-overlay');

        if (modal) modal.remove();                    const boardElement = this.createBoardElement(board);

    } else if (!event) {

        // Close button clicked                    container.appendChild(boardElement);            console.log('Event listeners setup completed');                    }

        const modal = document.querySelector('.modal-overlay');

        if (modal) modal.remove();                });

    }

}                        } catch (error) {                });



async function handleCreateBoard() {            } else {

    const title = document.getElementById('boardTitle').value;

    const description = document.getElementById('boardDescription').value;                console.error('Failed to load boards');            console.error('Error setting up event listeners:', error);            });

    const isPrivate = document.getElementById('boardPrivacy').value === 'true';

                    container.innerHTML = '<div class="error">Failed to load boards</div>';

    if (!title.trim()) {

        showToast('Please enter a board title', 'error');            }        }            

        return;

    }        } catch (error) {

    

    try {            console.error('Error loading boards:', error);    }            // Search functionality

        const token = localStorage.getItem('token') || localStorage.getItem('authToken');

        if (!token) {            container.innerHTML = '<div class="error">Error loading boards</div>';

            window.location.href = 'login.html';

            return;        }                const searchInput = document.getElementById('searchInput');

        }

            }

        const response = await fetch('http://localhost:3002/api/boards', {

            method: 'POST',        showBoardsView() {            const searchBtn = document.querySelector('.search-btn');

            headers: {

                'Authorization': `Bearer ${token}`,    async loadPinsView(container) {

                'Content-Type': 'application/json'

            },        try {        console.log('Switching to boards view');            

            body: JSON.stringify({

                title: title.trim(),            const token = localStorage.getItem('token') || localStorage.getItem('authToken');

                description: description.trim(),

                isPrivate: isPrivate            if (!token) {        this.currentNavView = 'boards';            if (searchInput) {

            })

        });                window.location.href = 'login.html';

        

        if (response.ok) {                return;                        searchInput.addEventListener('input', (e) => {

            closeModal();

            showToast('Board created successfully!', 'success');            }

            

            // Refresh boards view if currently viewing boards                    // Update active navigation                    try {

            if (currentNavView === 'boards') {

                loadBoardsView();            container.innerHTML = '<div class="loading">Loading pins...</div>';

            }

                                document.querySelectorAll('.user-nav button').forEach(btn => btn.classList.remove('active'));                        this.searchContent(e.target.value);

        } else {

            const errorData = await response.json();            const response = await fetch('http://localhost:3002/api/pins/user', {

            throw new Error(errorData.message || 'Failed to create board');

        }                headers: { 'Authorization': `Bearer ${token}` }        document.getElementById('boardsNavBtn')?.classList.add('active');                    } catch (error) {

    } catch (error) {

        console.error('Error creating board:', error);            });

        showToast('Error creating board. Please try again.', 'error');

    }                                            console.error('Error in search:', error);

}

            if (response.ok) {

async function handleCreatePin() {

    const title = document.getElementById('pinTitle').value;                const data = await response.json();        // Load boards content                    }

    const description = document.getElementById('pinDescription').value;

    const boardId = document.getElementById('pinBoard').value;                const pins = data.pins || [];

    const tags = document.getElementById('pinTags').value;

    const imageFile = document.getElementById('pinImageInput').files[0];                        const container = document.getElementById('masonryContainer');                });

    

    if (!title.trim() || !boardId || !imageFile) {                container.innerHTML = '';

        showToast('Please fill in all required fields', 'error');

        return;                        if (container) {                

    }

                    if (pins.length === 0) {

    try {

        const token = localStorage.getItem('token') || localStorage.getItem('authToken');                    container.innerHTML = `            this.loadBoardsView(container);                // Handle Enter key

        if (!token) {

            window.location.href = 'login.html';                        <div class="no-content">

            return;

        }                            <h3>No pins yet</h3>        }                searchInput.addEventListener('keypress', (e) => {

        

        // For demo purposes, use a placeholder image URL                            <p>Upload your first pin to get started!</p>

        const imageUrl = `https://images.unsplash.com/photo-${Date.now()}?w=300&h=400&fit=crop`;

                                    <button onclick="pinterestBoards.uploadPin()" class="btn btn-primary">Upload Pin</button>    }                    if (e.key === 'Enter') {

        const tagsArray = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];

                                </div>

        const pinData = {

            title: title.trim(),                    `;                            try {

            description: description.trim(),

            imageUrl: imageUrl,                    return;

            tags: tagsArray

        };                }    showPinsView() {                            this.searchContent(e.target.value);

        

        const response = await fetch(`http://localhost:3002/api/pins/boards/${boardId}/pins`, {                

            method: 'POST',

            headers: {                pins.forEach(pin => {        console.log('Switching to pins view');                        } catch (error) {

                'Authorization': `Bearer ${token}`,

                'Content-Type': 'application/json'                    const pinElement = this.createPinElement(pin);

            },

            body: JSON.stringify(pinData)                    container.appendChild(pinElement);        this.currentNavView = 'pins';                            console.error('Error in search:', error);

        });

                        });

        if (response.ok) {

            closeModal();                                                }

            showToast('Pin created successfully!', 'success');

                        } else {

            // Refresh the current view

            if (currentNavView === 'boards') {                console.error('Failed to load pins');        // Update active navigation                    }

                loadBoardsView();

            } else if (currentNavView === 'pins') {                container.innerHTML = '<div class="error">Failed to load pins</div>';

                loadPinsView();

            }            }        document.querySelectorAll('.user-nav button').forEach(btn => btn.classList.remove('active'));                });

            

        } else {        } catch (error) {

            const errorData = await response.json();

            throw new Error(errorData.message || 'Failed to create pin');            console.error('Error loading pins:', error);        document.getElementById('pinsNavBtn')?.classList.add('active');            }

        }

    } catch (error) {            container.innerHTML = '<div class="error">Error loading pins</div>';

        console.error('Error creating pin:', error);

        showToast('Error creating pin. Please try again.', 'error');        }                    

    }

}    }



async function loadBoardsForPinSelection() {            // Load pins content            if (searchBtn) {

    const select = document.getElementById('pinBoard');

    if (!select) return;    async loadLikedPinsView(container) {

    

    try {        container.innerHTML = `        const container = document.getElementById('masonryContainer');                searchBtn.addEventListener('click', () => {

        const token = localStorage.getItem('token') || localStorage.getItem('authToken');

        const response = await fetch('http://localhost:3002/api/boards', {            <div class="feature-placeholder">

            headers: { 'Authorization': `Bearer ${token}` }

        });                <h3>❤️ Liked Pins</h3>        if (container) {                    const query = searchInput ? searchInput.value : '';

        

        if (response.ok) {                <p>Your liked pins will appear here.</p>

            const data = await response.json();

            const boards = data.boards || [];                <p><em>Feature coming soon...</em></p>            this.loadPinsView(container);                    try {

            

            select.innerHTML = '<option value="">Select a board...</option>';            </div>

            boards.forEach(board => {

                const option = document.createElement('option');        `;        }                        this.searchContent(query);

                option.value = board._id;

                option.textContent = board.title;    }

                select.appendChild(option);

            });        }                    } catch (error) {

        }

    } catch (error) {    async loadFollowingView(container) {

        console.error('Error loading boards:', error);

        select.innerHTML = '<option value="">Error loading boards</option>';        try {                            console.error('Error in search:', error);

    }

}            const token = localStorage.getItem('token') || localStorage.getItem('authToken');



// Utility Functions            if (!token) {    async loadBoardsView(container) {                    }

function handleLogout() {

    if (confirm('Are you sure you want to logout?')) {                window.location.href = 'login.html';

        localStorage.removeItem('token');

        localStorage.removeItem('authToken');                return;        try {                });

        localStorage.removeItem('user');

        showToast('Logged out successfully', 'success');            }

        

        setTimeout(() => {                        const token = localStorage.getItem('token');            }

            window.location.href = 'login.html';

        }, 1000);            const response = await fetch('http://localhost:3002/api/auth/profile', {

    }

}                headers: { 'Authorization': `Bearer ${token}` }            if (!token) {            



function saveSettings() {            });

    showToast('Settings saved successfully!', 'success');

}                            window.location.href = 'login.html';            // Card interactions



function showToast(message, type = 'info') {            if (response.ok) {

    // Remove existing toast

    const existingToast = document.querySelector('.toast');                const userData = await response.json();                return;            try {

    if (existingToast) {

        existingToast.remove();                const following = userData.following || [];

    }

                                }                this.setupCardInteractions();

    const toast = document.createElement('div');

    toast.className = `toast toast-${type}`;                container.innerHTML = `

    toast.innerHTML = `

        <div class="toast-content">                    <div class="following-view">                        } catch (error) {

            <span class="toast-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>

            <span class="toast-message">${message}</span>                        <h3>👥 Following (${following.length})</h3>

        </div>

    `;                        ${following.length === 0 ?             const response = await fetch('http://localhost:3002/api/boards', {                console.error('Error setting up card interactions:', error);

    

    document.body.appendChild(toast);                            '<p>You are not following anyone yet.</p>' : 

    

    // Show toast with animation                            following.map(user => `                headers: { 'Authorization': `Bearer ${token}` }            }

    setTimeout(() => toast.classList.add('active'), 10);

                                    <div class="user-card">

    // Auto hide toast after 3 seconds

    setTimeout(() => {                                    <img src="${user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face'}" alt="${user.name}" class="user-avatar">            });            

        toast.classList.remove('active');

        setTimeout(() => toast.remove(), 300);                                    <div class="user-info">

    }, 3000);

}                                        <h4>${user.name}</h4>                        console.log('All event listeners setup completed');



async function loadUserProfile() {                                        <p>@${user.username}</p>

    try {

        const token = localStorage.getItem('token') || localStorage.getItem('authToken');                                    </div>            if (response.ok) {            

        if (!token) {

            console.error('No token found, redirecting to login');                                </div>

            window.location.href = 'login.html';

            return;                            `).join('')                const data = await response.json();        } catch (error) {

        }

                                }

        const response = await fetch('http://localhost:3002/api/auth/profile', {

            headers: {                    </div>                const boards = data.boards || [];            console.error('Error setting up event listeners:', error);

                'Authorization': `Bearer ${token}`

            }                `;

        });

                    } else {                        }

        if (response.ok) {

            const userData = await response.json();                container.innerHTML = '<div class="error">Failed to load following</div>';

            console.log('User profile loaded:', userData);

            updateProfileDisplay(userData);            }                container.innerHTML = '';    }

        } else {

            console.error('Failed to load profile');        } catch (error) {

            if (response.status === 401) {

                localStorage.removeItem('token');            console.error('Error loading following:', error);                    

                localStorage.removeItem('authToken');

                window.location.href = 'login.html';            container.innerHTML = '<div class="error">Error loading following</div>';

            }

        }        }                if (boards.length === 0) {    loadUserProfile() {

    } catch (error) {

        console.error('Error loading user profile:', error);    }

    }

}                        container.innerHTML = `        console.log('loadUserProfile called');



function updateProfileDisplay(userData) {    async loadActivityView(container) {

    try {

        const profileName = document.getElementById('profileNameDisplay');        container.innerHTML = `                        <div class="no-content">        

        const profileUsername = document.getElementById('profileUsernameDisplay');

        const profileBio = document.getElementById('profileBioDisplay');            <div class="feature-placeholder">

        const profileAvatar = document.getElementById('profileAvatarDisplay');

                        <h3>🔔 Activity</h3>                            <h3>No boards yet</h3>        // Check if auth functions are available

        if (profileName) profileName.textContent = userData.name || 'User Name';

        if (profileUsername) profileUsername.textContent = `@${userData.username || 'username'}`;                <p>Your recent activity will appear here.</p>

        if (profileBio) profileBio.textContent = userData.bio || 'Bio not set';

        if (profileAvatar) {                <ul>                            <p>Create your first board to organize your pins!</p>        let authState = { isAuthenticated: false, user: null };

            profileAvatar.textContent = userData.name ? userData.name.charAt(0).toUpperCase() : 'U';

        }                    <li>Pin saves</li>

        

        console.log('Profile display updated successfully');                    <li>Board updates</li>                            <button onclick="pinterestBoards.createBoard()" class="btn-primary">Create Board</button>        let userData = null;

    } catch (error) {

        console.error('Error updating profile display:', error);                    <li>Follower activity</li>

    }

}                    <li>Comments and likes</li>                        </div>        



function toggleProfileEdit(isEditing) {                </ul>

    console.log('Profile edit toggle:', isEditing);

    // Implementation for profile editing can be added here                <p><em>Feature coming soon...</em></p>                    `;        if (typeof checkAuthState === 'function') {

}

            </div>

function switchView(view) {

    console.log('Switching view to:', view);        `;                    return;            authState = checkAuthState();

    

    // Update active view button    }

    document.querySelectorAll('.view-btn').forEach(btn => {

        btn.classList.remove('active');                    }            console.log('Auth state from checkAuthState:', authState);

    });

    document.querySelector(`[data-view="${view}"]`)?.classList.add('active');    async loadSettingsView(container) {

    

    // Apply view-specific styling        container.innerHTML = `                        } else {

    const container = document.getElementById('masonryContainer');

    if (container) {            <div class="settings-view">

        container.className = `masonry-container ${view}-view`;

    }                <h3>⚙️ Settings</h3>                boards.forEach(board => {            console.warn('checkAuthState function not available');

}

                <div class="settings-section">

function handleSearch(query) {

    console.log('Searching for:', query);                    <h4>Account Settings</h4>                    const boardElement = this.createBoardElement(board);        }

    // Basic search implementation

    if (query.trim()) {                    <div class="setting-item">

        const cards = document.querySelectorAll('.inspoSphere-card');

        cards.forEach(card => {                        <label>Email Notifications</label>                    container.appendChild(boardElement);        

            const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';

            const description = card.querySelector('.card-description')?.textContent.toLowerCase() || '';                        <input type="checkbox" checked>

            const searchTerm = query.toLowerCase();

                                </div>                });        if (typeof getCurrentUser === 'function') {

            if (title.includes(searchTerm) || description.includes(searchTerm)) {

                card.style.display = 'block';                    <div class="setting-item">

            } else {

                card.style.display = 'none';                        <label>Privacy Settings</label>                            userData = getCurrentUser();

            }

        });                        <select>

    } else {

        const cards = document.querySelectorAll('.inspoSphere-card');                            <option>Public</option>            } else {            console.log('User data from getCurrentUser:', userData);

        cards.forEach(card => {

            card.style.display = 'block';                            <option>Private</option>

        });

    }                        </select>                console.error('Failed to load boards');        } else {

}

                    </div>

// Initialize when DOM is loaded

document.addEventListener('DOMContentLoaded', function() {                </div>                container.innerHTML = '<div class="error">Failed to load boards</div>';            console.warn('getCurrentUser function not available');

    console.log('DOM Content Loaded - Initializing InspoSphere Boards');

    try {                <div class="settings-section">

        initializeBoardsPage();

        console.log('InspoSphere Boards initialized successfully');                    <h4>Display Settings</h4>            }        }

    } catch (error) {

        console.error('Failed to initialize InspoSphere Boards:', error);                    <div class="setting-item">

    }

});                        <label>Theme</label>        } catch (error) {        



console.log('InspoSphere Boards script loaded');                        <select>

                            <option>Light</option>            console.error('Error loading boards:', error);        // Try to get user data from multiple sources

                            <option>Dark</option>

                            <option>Auto</option>            container.innerHTML = '<div class="error">Error loading boards</div>';        const user = userData || authState.user || {};

                        </select>

                    </div>        }        const isAuth = authState.isAuthenticated || (userData && userData.email);

                </div>

                <button class="btn btn-primary" onclick="pinterestBoards.saveSettings()">Save Settings</button>    }        

            </div>

        `;            console.log('Final user data:', { isAuth, user });

    }

        async loadPinsView(container) {        

    // Element Creation Functions

    createBoardElement(board) {        try {        if (!isAuth || !user.email) {

        const div = document.createElement('div');

        div.className = 'inspoSphere-card board-card';            const token = localStorage.getItem('token');            // Show demo/guest profile with sample data

        div.innerHTML = `

            <div class="card-image">            if (!token) {            this.loadDemoProfile();

                <img src="${board.coverImage || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop'}" 

                     alt="${board.title}" loading="lazy">                window.location.href = 'login.html';            return;

                <div class="card-overlay">

                    <button class="card-action-btn save-btn">💾</button>                return;        }

                    <button class="card-action-btn share-btn">🔗</button>

                    <button class="card-action-btn more-btn">⋯</button>            }        

                </div>

            </div>                    // Use user data if available, otherwise show default values

            <div class="card-content">

                <h3 class="card-title">${board.title}</h3>            const response = await fetch('http://localhost:3002/api/pins/user', {        const displayName = user.name || user.username || 'User';

                <p class="card-description">${board.description || ''}</p>

                <div class="card-stats">                headers: { 'Authorization': `Bearer ${token}` }        const displayEmail = user.email || '';

                    <span class="pin-count">${board.pins?.length || 0} pins</span>

                </div>            });        const displayUsername = user.username || user.email?.split('@')[0] || 'user';

            </div>

        `;                    const displayBio = user.bio || 'Creative enthusiast sharing inspiration ✨';

        

        // Add click handler to view board details            if (response.ok) {        const displayLocation = user.location || '';

        div.addEventListener('click', () => {

            window.location.href = `board-detail.html?id=${board._id}`;                const data = await response.json();        

        });

                        const pins = data.pins || [];        // Update profile display elements

        return div;

    }                        const profileName = document.getElementById('profileNameDisplay');

    

    createPinElement(pin) {                container.innerHTML = '';        const profileUsername = document.getElementById('profileUsernameDisplay');

        const div = document.createElement('div');

        div.className = 'inspoSphere-card pin-card';                        const profileAvatar = document.getElementById('profileAvatarDisplay');

        div.innerHTML = `

            <div class="card-image">                if (pins.length === 0) {        const profileBio = document.getElementById('profileBioDisplay');

                <img src="${pin.imageUrl}" alt="${pin.title}" loading="lazy">

                <div class="card-overlay">                    container.innerHTML = `        

                    <button class="card-action-btn save-btn">💾</button>

                    <button class="card-action-btn share-btn">🔗</button>                        <div class="no-content">        if (profileName) profileName.textContent = displayName;

                    <button class="card-action-btn more-btn">⋯</button>

                </div>                            <h3>No pins yet</h3>        if (profileUsername) profileUsername.textContent = `@${displayUsername}`;

            </div>

            <div class="card-content">                            <p>Upload your first pin to get started!</p>        if (profileAvatar) profileAvatar.textContent = displayName.charAt(0).toUpperCase();

                <h4 class="card-title">${pin.title}</h4>

                <p class="card-description">${pin.description || ''}</p>                            <button onclick="pinterestBoards.uploadPin()" class="btn-primary">Upload Pin</button>        if (profileBio) profileBio.textContent = displayBio;

                ${pin.tags && pin.tags.length > 0 ? `

                    <div class="card-tags">                        </div>        

                        ${pin.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}

                    </div>                    `;        // Update edit form with current values

                ` : ''}

            </div>                    return;        const editName = document.getElementById('editName');

        `;

                        }        const editUsername = document.getElementById('editUsername');

        return div;

    }                        const editBio = document.getElementById('editBio');

    

    // Modal Functions                pins.forEach(pin => {        const editLocation = document.getElementById('editLocation');

    createBoard() {

        const modalHTML = `                    const pinElement = this.createPinElement(pin);        

            <div class="modal-overlay" onclick="this.remove()">

                <div class="modal-content" onclick="event.stopPropagation()">                    container.appendChild(pinElement);        if (editName) editName.value = displayName;

                    <div class="modal-header">

                        <h2>Create Board</h2>                });        if (editUsername) editUsername.value = displayUsername;

                        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">&times;</button>

                    </div>                        if (editBio) editBio.value = displayBio;

                    <div class="modal-body">

                        <form id="createBoardForm">            } else {        if (editLocation) editLocation.value = displayLocation;

                            <div class="form-group">

                                <label for="boardTitle">Board Title *</label>                console.error('Failed to load pins');        

                                <input type="text" id="boardTitle" name="title" required placeholder="Enter board title">

                            </div>                container.innerHTML = '<div class="error">Failed to load pins</div>';        // Update stats (mock data for now, but could be from API)

                            <div class="form-group">

                                <label for="boardDescription">Description</label>            }        this.updateStats();

                                <textarea id="boardDescription" name="description" placeholder="What's your board about?" rows="3"></textarea>

                            </div>        } catch (error) {        

                            <div class="form-group">

                                <label for="boardPrivacy">Privacy</label>            console.error('Error loading pins:', error);        // Log user data for debugging

                                <select id="boardPrivacy" name="isPrivate">

                                    <option value="false">Public</option>            container.innerHTML = '<div class="error">Error loading pins</div>';        console.log('Loaded user profile:', {

                                    <option value="true">Private</option>

                                </select>        }            isAuth,

                            </div>

                        </form>    }            user,

                    </div>

                    <div class="modal-footer">                displayName,

                        <button type="button" class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>

                        <button type="button" class="btn btn-primary" onclick="pinterestBoards.handleCreateBoard(event)">Create Board</button>    createBoardElement(board) {            displayUsername,

                    </div>

                </div>        const div = document.createElement('div');            displayBio

            </div>

        `;        div.className = 'board-card';        });

        

        document.body.insertAdjacentHTML('beforeend', modalHTML);        div.innerHTML = `    }

        

        // Focus on title input            <div class="board-cover">    

        setTimeout(() => {

            document.getElementById('boardTitle')?.focus();                <img src="${board.coverImage || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop'}"     loadDemoProfile() {

        }, 100);

    }                     alt="${board.title}" loading="lazy">        console.log('Loading demo profile for guest user...');

    

    async handleCreateBoard(e) {            </div>        

        const title = document.getElementById('boardTitle').value;

        const description = document.getElementById('boardDescription').value;            <div class="board-info">        // Demo user data for testing

        const isPrivate = document.getElementById('boardPrivacy').value === 'true';

                        <h3>${board.title}</h3>        const demoUser = {

        if (!title.trim()) {

            this.showToast('Please enter a board title', 'error');                <p class="board-description">${board.description || ''}</p>            name: 'Creative User',

            return;

        }                <span class="pin-count">${board.pins?.length || 0} pins</span>            username: 'creativeuser',

        

        try {            </div>            bio: 'Passionate about design, photography, and creative inspiration ✨',

            const token = localStorage.getItem('token') || localStorage.getItem('authToken');

            if (!token) {        `;            location: 'Design Studio'

                window.location.href = 'login.html';

                return;                };

            }

                    // Add click handler to view board details        

            const response = await fetch('http://localhost:3002/api/boards', {

                method: 'POST',        div.addEventListener('click', () => {        // Update profile display elements

                headers: {

                    'Authorization': `Bearer ${token}`,            window.location.href = `board-detail.html?id=${board._id}`;        const profileName = document.getElementById('profileNameDisplay');

                    'Content-Type': 'application/json'

                },        });        const profileUsername = document.getElementById('profileUsernameDisplay');

                body: JSON.stringify({

                    title: title.trim(),                const profileAvatar = document.getElementById('profileAvatarDisplay');

                    description: description.trim(),

                    isPrivate: isPrivate        return div;        const profileBio = document.getElementById('profileBioDisplay');

                })

            });    }        

            

            if (response.ok) {            if (profileName) profileName.textContent = demoUser.name;

                document.querySelector('.modal-overlay').remove();

                this.showToast('Board created successfully!', 'success');    createPinElement(pin) {        if (profileUsername) profileUsername.textContent = `@${demoUser.username}`;

                

                // Refresh boards view if currently viewing boards        const div = document.createElement('div');        if (profileAvatar) profileAvatar.textContent = demoUser.name.charAt(0).toUpperCase();

                if (this.currentNavView === 'boards') {

                    await this.refreshCurrentView();        div.className = 'pin-card';        if (profileBio) profileBio.textContent = demoUser.bio;

                }

                        div.innerHTML = `        

            } else {

                const errorData = await response.json();            <div class="pin-image">        // Update edit form with demo values

                throw new Error(errorData.message || 'Failed to create board');

            }                <img src="${pin.imageUrl}" alt="${pin.title}" loading="lazy">        const editName = document.getElementById('editName');

        } catch (error) {

            console.error('Error creating board:', error);                <div class="pin-overlay">        const editUsername = document.getElementById('editUsername');

            this.showToast('Error creating board. Please try again.', 'error');

        }                    <button class="save-btn">Save</button>        const editBio = document.getElementById('editBio');

    }

                    </div>        const editLocation = document.getElementById('editLocation');

    uploadPin() {

        const modalHTML = `            </div>        

            <div class="modal-overlay" onclick="this.remove()">

                <div class="modal-content" onclick="event.stopPropagation()">            <div class="pin-info">        if (editName) editName.value = demoUser.name;

                    <div class="modal-header">

                        <h2>Upload Pin</h2>                <h4>${pin.title}</h4>        if (editUsername) editUsername.value = demoUser.username;

                        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">&times;</button>

                    </div>                <p class="pin-description">${pin.description || ''}</p>        if (editBio) editBio.value = demoUser.bio;

                    <div class="modal-body">

                        <form id="uploadPinForm">            </div>        if (editLocation) editLocation.value = demoUser.location;

                            <div class="form-group">

                                <label for="pinImageInput">Image *</label>        `;        

                                <input type="file" id="pinImageInput" accept="image/*" required>

                                <div class="file-upload-hint">Choose an image file (JPEG, PNG, GIF)</div>                // Update stats

                            </div>

                            <div class="form-group">        return div;        this.updateStats();

                                <label for="pinTitle">Title *</label>

                                <input type="text" id="pinTitle" name="title" required placeholder="Enter pin title">    }        

                            </div>

                            <div class="form-group">            console.log('Demo profile loaded:', demoUser);

                                <label for="pinDescription">Description</label>

                                <textarea id="pinDescription" name="description" placeholder="Tell everyone what your Pin is about" rows="3"></textarea>    // Create Board Modal    }

                            </div>

                            <div class="form-group">    createBoard() {    

                                <label for="pinBoard">Board *</label>

                                <select id="pinBoard" name="boardId" required>        const modalHTML = `    loadGuestProfile() {

                                    <option value="">Select a board...</option>

                                </select>            <div class="modal-overlay" onclick="this.remove()">        console.log('Loading guest profile...');

                            </div>

                            <div class="form-group">                <div class="modal-content" onclick="event.stopPropagation()">        

                                <label for="pinTags">Tags</label>

                                <input type="text" id="pinTags" name="tags" placeholder="Add tags separated by commas">                    <div class="modal-header">        // Show login prompt in sidebar for guests

                            </div>

                        </form>                        <h2>Create Board</h2>        const sidebarContent = document.querySelector('.sidebar-content');

                    </div>

                    <div class="modal-footer">                        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">&times;</button>        if (sidebarContent) {

                        <button type="button" class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>

                        <button type="button" class="btn btn-primary" onclick="pinterestBoards.handleCreatePin(event)">Upload Pin</button>                    </div>            sidebarContent.innerHTML = `

                    </div>

                </div>                    <div class="modal-body">                <div class="guest-profile">

            </div>

        `;                        <form id="createBoardForm">                    <div class="guest-avatar">👤</div>

        

        document.body.insertAdjacentHTML('beforeend', modalHTML);                            <div class="form-group">                    <h3>Welcome to InspoSphere!</h3>

        

        // Load boards for selection                                <label for="boardTitle">Board Title *</label>                    <p>Sign in to create boards, save pins, and share your inspiration.</p>

        this.loadBoardsForPinSelection();

                                        <input type="text" id="boardTitle" name="title" required placeholder="Enter board title">                    <div class="guest-actions">

        // Focus on image input

        setTimeout(() => {                            </div>                        <a href="login.html" class="btn btn-primary" style="width: 100%; margin-bottom: 12px; text-align: center; display: block; text-decoration: none;">Sign In</a>

            document.getElementById('pinImageInput')?.focus();

        }, 100);                            <div class="form-group">                        <a href="signup.html" class="btn btn-ghost" style="width: 100%; text-align: center; display: block; text-decoration: none;">Create Account</a>

    }

                                    <label for="boardDescription">Description</label>                    </div>

    async handleCreatePin(e) {

        const title = document.getElementById('pinTitle').value;                                <textarea id="boardDescription" name="description" placeholder="What's your board about?" rows="3"></textarea>                    <div class="guest-explore">

        const description = document.getElementById('pinDescription').value;

        const boardId = document.getElementById('pinBoard').value;                            </div>                        <h4>Explore Popular Boards</h4>

        const tags = document.getElementById('pinTags').value;

        const imageFile = document.getElementById('pinImageInput').files[0];                            <div class="form-group">                        <div class="popular-categories">

        

        if (!title.trim() || !boardId || !imageFile) {                                <label for="boardPrivacy">Privacy</label>                            <span class="category-tag">Design</span>

            this.showToast('Please fill in all required fields', 'error');

            return;                                <select id="boardPrivacy" name="isPrivate">                            <span class="category-tag">Photography</span>

        }

                                            <option value="false">Public</option>                            <span class="category-tag">Travel</span>

        try {

            const token = localStorage.getItem('token') || localStorage.getItem('authToken');                                    <option value="true">Private</option>                            <span class="category-tag">Food</span>

            if (!token) {

                window.location.href = 'login.html';                                </select>                        </div>

                return;

            }                            </div>                    </div>

            

            // For demo purposes, use a placeholder image URL                        </form>                </div>

            const imageUrl = `https://images.unsplash.com/photo-${Date.now()}?w=300&h=400&fit=crop`;

                                </div>            `;

            const tagsArray = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];

                                <div class="modal-footer">        }

            const pinData = {

                title: title.trim(),                        <button type="button" class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>        

                description: description.trim(),

                imageUrl: imageUrl,                        <button type="button" class="btn-primary" onclick="pinterestBoards.handleCreateBoard(event)">Create Board</button>        // Update stats for guest

                tags: tagsArray

            };                    </div>        const boardsCount = document.getElementById('boardsCount');

            

            const response = await fetch(`http://localhost:3002/api/pins/boards/${boardId}/pins`, {                </div>        const pinsCount = document.getElementById('pinsCount');

                method: 'POST',

                headers: {            </div>        const followingCount = document.getElementById('followingCount');

                    'Authorization': `Bearer ${token}`,

                    'Content-Type': 'application/json'        `;        

                },

                body: JSON.stringify(pinData)                if (boardsCount) boardsCount.textContent = '10';

            });

                    document.body.insertAdjacentHTML('beforeend', modalHTML);        if (pinsCount) pinsCount.textContent = '100+';

            if (response.ok) {

                document.querySelector('.modal-overlay').remove();                if (followingCount) followingCount.textContent = '0';

                this.showToast('Pin created successfully!', 'success');

                        // Focus on title input    }

                // Refresh the current view

                await this.refreshCurrentView();        setTimeout(() => {    

                

            } else {            document.getElementById('boardTitle')?.focus();    updateStats() {

                const errorData = await response.json();

                throw new Error(errorData.message || 'Failed to create pin');        }, 100);        const boardsCount = document.getElementById('boardsCount');

            }

        } catch (error) {    }        const pinsCount = document.getElementById('pinsCount');

            console.error('Error creating pin:', error);

            this.showToast('Error creating pin. Please try again.', 'error');            const followingCount = document.getElementById('followingCount');

        }

    }    async handleCreateBoard(e) {        

    

    // Utility Functions        const title = document.getElementById('boardTitle').value;        // Get actual counts from the page

    async refreshCurrentView() {

        const container = document.getElementById('masonryContainer');        const description = document.getElementById('boardDescription').value;        const boardCards = document.querySelectorAll('.pinterest-card');

        if (!container) return;

                const isPrivate = document.getElementById('boardPrivacy').value === 'true';        

        switch (this.currentNavView) {

            case 'boards':                if (boardsCount) boardsCount.textContent = boardCards.length;

                await this.loadBoardsView(container);

                break;        if (!title.trim()) {        if (pinsCount) pinsCount.textContent = Math.floor(Math.random() * 200) + 50; // Mock data

            case 'pins':

                await this.loadPinsView(container);            this.showToast('Please enter a board title', 'error');        if (followingCount) followingCount.textContent = Math.floor(Math.random() * 100) + 20; // Mock data

                break;

            case 'liked':            return;    }

                await this.loadLikedPinsView(container);

                break;        }    

            case 'following':

                await this.loadFollowingView(container);            toggleProfileEdit(enable) {

                break;

            case 'activity':        try {        console.log('toggleProfileEdit called with:', enable);

                await this.loadActivityView(container);

                break;            const token = localStorage.getItem('token');        

            case 'settings':

                await this.loadSettingsView(container);            if (!token) {        const displayDiv = document.getElementById('profileDisplay');

                break;

            default:                window.location.href = 'login.html';        const editForm = document.getElementById('profileEditForm');

                await this.loadBoardsView(container);

        }                return;        const editBtn = document.getElementById('editProfileBtn');

    }

                }        

    async loadBoardsForPinSelection() {

        const select = document.getElementById('pinBoard');                    console.log('Profile elements found:', { 

        if (!select) return;

                    const response = await fetch('http://localhost:3002/api/boards', {            displayDiv: !!displayDiv, 

        try {

            const token = localStorage.getItem('token') || localStorage.getItem('authToken');                method: 'POST',            editForm: !!editForm, 

            const response = await fetch('http://localhost:3002/api/boards', {

                headers: { 'Authorization': `Bearer ${token}` }                headers: {            editBtn: !!editBtn 

            });

                                'Authorization': `Bearer ${token}`,        });

            if (response.ok) {

                const data = await response.json();                    'Content-Type': 'application/json'        

                const boards = data.boards || [];

                                },        if (!displayDiv || !editForm || !editBtn) {

                select.innerHTML = '<option value="">Select a board...</option>';

                boards.forEach(board => {                body: JSON.stringify({            console.error('Required profile elements not found');

                    const option = document.createElement('option');

                    option.value = board._id;                    title: title.trim(),            return;

                    option.textContent = board.title;

                    select.appendChild(option);                    description: description.trim(),        }

                });

            }                    isPrivate: isPrivate        

        } catch (error) {

            console.error('Error loading boards:', error);                })        if (enable) {

            select.innerHTML = '<option value="">Error loading boards</option>';

        }            });            displayDiv.style.display = 'none';

    }

                            editForm.style.display = 'block';

    handleLogout() {

        if (confirm('Are you sure you want to logout?')) {            if (response.ok) {            editBtn.textContent = '👁️ View';

            localStorage.removeItem('token');

            localStorage.removeItem('authToken');                document.querySelector('.modal-overlay').remove();            editBtn.innerHTML = '👁️ View';

            localStorage.removeItem('user');

            this.showToast('Logged out successfully', 'success');                this.showToast('Board created successfully!', 'success');            this.isEditingProfile = true;

            

            setTimeout(() => {                            console.log('Switched to edit mode');

                window.location.href = 'login.html';

            }, 1000);                // Refresh boards view if currently viewing boards        } else {

        }

    }                if (this.currentNavView === 'boards') {            displayDiv.style.display = 'block';

    

    saveSettings() {                    await this.refreshBoardsView();            editForm.style.display = 'none';

        this.showToast('Settings saved successfully!', 'success');

    }                }            editBtn.textContent = '✏️ Edit';

    

    // Toast notification system                            editBtn.innerHTML = '✏️ Edit';

    showToast(message, type = 'info') {

        // Remove existing toast            } else {            this.isEditingProfile = false;

        const existingToast = document.querySelector('.toast');

        if (existingToast) {                const errorData = await response.json();            console.log('Switched to view mode');

            existingToast.remove();

        }                throw new Error(errorData.message || 'Failed to create board');        }

        

        const toast = document.createElement('div');            }    }

        toast.className = `toast toast-${type}`;

        toast.innerHTML = `        } catch (error) {    

            <div class="toast-content">

                <span class="toast-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>            console.error('Error creating board:', error);    saveProfile() {

                <span class="toast-message">${message}</span>

            </div>            this.showToast('Error creating board. Please try again.', 'error');        const editName = document.getElementById('editName').value.trim();

        `;

                }        const editUsername = document.getElementById('editUsername').value.trim();

        document.body.appendChild(toast);

            }        const editBio = document.getElementById('editBio').value.trim();

        // Show toast with animation

        setTimeout(() => toast.classList.add('active'), 10);            const editLocation = document.getElementById('editLocation').value.trim();

        

        // Auto hide toast after 3 seconds    // Upload Pin Modal        

        setTimeout(() => {

            toast.classList.remove('active');    uploadPin() {        // Validate required fields

            setTimeout(() => toast.remove(), 300);

        }, 3000);        const modalHTML = `        if (!editName) {

    }

                <div class="modal-overlay" onclick="this.remove()">            this.showToast('Name is required!', 'error');

    // Profile functionality

    async loadUserProfile() {                <div class="modal-content" onclick="event.stopPropagation()">            return;

        try {

            const token = localStorage.getItem('token') || localStorage.getItem('authToken');                    <div class="modal-header">        }

            if (!token) {

                console.error('No token found, redirecting to login');                        <h2>Upload Pin</h2>        

                window.location.href = 'login.html';

                return;                        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">&times;</button>        if (!editUsername) {

            }

                                </div>            this.showToast('Username is required!', 'error');

            const response = await fetch('http://localhost:3002/api/auth/profile', {

                headers: {                    <div class="modal-body">            return;

                    'Authorization': `Bearer ${token}`

                }                        <form id="uploadPinForm">        }

            });

                                        <div class="form-group">        

            if (response.ok) {

                const userData = await response.json();                                <label for="pinImageInput">Image *</label>        // Update display immediately

                console.log('User profile loaded:', userData);

                this.updateProfileDisplay(userData);                                <input type="file" id="pinImageInput" accept="image/*" required>        const profileName = document.getElementById('profileNameDisplay');

            } else {

                console.error('Failed to load profile');                                <div class="file-upload-hint">Choose an image file (JPEG, PNG, GIF)</div>        const profileUsername = document.getElementById('profileUsernameDisplay');

                if (response.status === 401) {

                    localStorage.removeItem('token');                            </div>        const profileBio = document.getElementById('profileBioDisplay');

                    localStorage.removeItem('authToken');

                    window.location.href = 'login.html';                            <div class="form-group">        const profileAvatar = document.getElementById('profileAvatarDisplay');

                }

            }                                <label for="pinTitle">Title *</label>        

        } catch (error) {

            console.error('Error loading user profile:', error);                                <input type="text" id="pinTitle" name="title" required placeholder="Enter pin title">        if (profileName) profileName.textContent = editName;

        }

    }                            </div>        if (profileUsername) profileUsername.textContent = `@${editUsername}`;

    

    updateProfileDisplay(userData) {                            <div class="form-group">        if (profileBio) profileBio.textContent = editBio || 'Creative enthusiast sharing inspiration ✨';

        try {

            const profileName = document.getElementById('profileNameDisplay');                                <label for="pinDescription">Description</label>        if (profileAvatar) profileAvatar.textContent = editName.charAt(0).toUpperCase();

            const profileUsername = document.getElementById('profileUsernameDisplay');

            const profileBio = document.getElementById('profileBioDisplay');                                <textarea id="pinDescription" name="description" placeholder="Tell everyone what your Pin is about" rows="3"></textarea>        

            const profileAvatar = document.getElementById('profileAvatarDisplay');

                                        </div>        // Update localStorage with current user data

            if (profileName) profileName.textContent = userData.name || 'User Name';

            if (profileUsername) profileUsername.textContent = `@${userData.username || 'username'}`;                            <div class="form-group">        const currentUser = getCurrentUser() || {};

            if (profileBio) profileBio.textContent = userData.bio || 'Bio not set';

            if (profileAvatar) {                                <label for="pinBoard">Board *</label>        const updatedUser = {

                profileAvatar.textContent = userData.name ? userData.name.charAt(0).toUpperCase() : 'U';

            }                                <select id="pinBoard" name="boardId" required>            ...currentUser,

            

            console.log('Profile display updated successfully');                                    <option value="">Select a board...</option>            name: editName,

        } catch (error) {

            console.error('Error updating profile display:', error);                                </select>            username: editUsername,

        }

    }                            </div>            bio: editBio || 'Creative enthusiast sharing inspiration ✨',

    

    toggleProfileEdit(isEditing) {                            <div class="form-group">            location: editLocation

        // Implementation for profile editing

        console.log('Profile edit toggle:', isEditing);                                <label for="pinTags">Tags</label>        };

    }

                                    <input type="text" id="pinTags" name="tags" placeholder="Add tags separated by commas">        

    async saveProfile() {

        // Implementation for saving profile                            </div>        localStorage.setItem('user', JSON.stringify(updatedUser));

        console.log('Save profile');

    }                        </form>        

    

    setupMasonryLayout() {                    </div>        // Update navigation to reflect changes

        console.log('Setting up masonry layout...');

        try {                    <div class="modal-footer">        if (typeof updateNavigation === 'function') {

            const container = document.getElementById('masonryContainer');

            if (container) {                        <button type="button" class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>            updateNavigation();

                this.loadBoardsView(container);

            }                        <button type="button" class="btn-primary" onclick="pinterestBoards.handleCreatePin(event)">Upload Pin</button>        }

            console.log('Masonry layout setup completed');

        } catch (error) {                    </div>        

            console.error('Error setting up masonry layout:', error);

        }                </div>        // Show success message

    }

                </div>        this.showToast('Profile updated successfully! ✨', 'success');

    setupResponsiveDesign() {

        console.log('Setting up responsive design...');        `;        

        try {

            window.addEventListener('resize', () => {                // Switch back to display mode

                clearTimeout(this.resizeTimeout);

                this.resizeTimeout = setTimeout(() => {        document.body.insertAdjacentHTML('beforeend', modalHTML);        this.toggleProfileEdit(false);

                    this.refreshMasonryLayout();

                }, 300);                

            });

            console.log('Responsive design setup completed');        // Load boards for selection        // Log for debugging

        } catch (error) {

            console.error('Error setting up responsive design:', error);        this.loadBoardsForPinSelection();        console.log('Profile saved:', updatedUser);

        }

    }            }

    

    refreshMasonryLayout() {        // Focus on image input    

        const container = document.getElementById('masonryContainer');

        if (container) {        setTimeout(() => {    toggleSidebar() {

            container.style.height = 'auto';

        }            document.getElementById('pinImageInput')?.focus();        const sidebar = document.getElementById('profileSidebar');

    }

            }, 100);        const overlay = document.querySelector('.sidebar-overlay') || this.createOverlay();

    toggleSidebar() {

        console.log('Toggling sidebar...');    }        

        this.isSidebarOpen = !this.isSidebarOpen;

                    if (this.isSidebarOpen) {

        const sidebar = document.querySelector('.profile-sidebar');

        const mainContent = document.querySelector('.inspoSphere-main');    async handleCreatePin(e) {            this.closeSidebar();

        

        if (sidebar) {        const title = document.getElementById('pinTitle').value;        } else {

            sidebar.classList.toggle('open', this.isSidebarOpen);

        }        const description = document.getElementById('pinDescription').value;            this.openSidebar();

        if (mainContent) {

            mainContent.classList.toggle('sidebar-open', this.isSidebarOpen);        const boardId = document.getElementById('pinBoard').value;        }

        }

    }        const tags = document.getElementById('pinTags').value;    }

    

    switchView(view) {        const imageFile = document.getElementById('pinImageInput').files[0];    

        console.log('Switching view to:', view);

        this.currentView = view;            openSidebar() {

        

        // Update active view button        if (!title.trim() || !boardId || !imageFile) {        const sidebar = document.getElementById('profileSidebar');

        document.querySelectorAll('.view-btn').forEach(btn => {

            btn.classList.remove('active');            this.showToast('Please fill in all required fields', 'error');        const overlay = document.querySelector('.sidebar-overlay') || this.createOverlay();

        });

        document.querySelector(`[data-view="${view}"]`)?.classList.add('active');            return;        

        

        // Apply view-specific styling        }        sidebar.classList.add('active');

        const container = document.getElementById('masonryContainer');

        if (container) {                overlay.classList.add('active');

            container.className = `masonry-container ${view}-view`;

        }        try {        this.isSidebarOpen = true;

    }

                const token = localStorage.getItem('token');    }

    handleSearch(query) {

        console.log('Searching for:', query);            if (!token) {    

        // Basic search implementation

        if (query.trim()) {                window.location.href = 'login.html';    closeSidebar() {

            // Filter current view based on search query

            const cards = document.querySelectorAll('.inspoSphere-card');                return;        const sidebar = document.getElementById('profileSidebar');

            cards.forEach(card => {

                const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';            }        const overlay = document.querySelector('.sidebar-overlay');

                const description = card.querySelector('.card-description')?.textContent.toLowerCase() || '';

                const searchTerm = query.toLowerCase();                    

                

                if (title.includes(searchTerm) || description.includes(searchTerm)) {            // For demo purposes, use a placeholder image URL        sidebar.classList.remove('active');

                    card.style.display = 'block';

                } else {            const imageUrl = `https://images.unsplash.com/photo-${Date.now()}?w=300&h=400&fit=crop`;        if (overlay) overlay.classList.remove('active');

                    card.style.display = 'none';

                }                    this.isSidebarOpen = false;

            });

        } else {            const tagsArray = tags ? tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [];    }

            // Show all cards if search is empty

            const cards = document.querySelectorAll('.inspoSphere-card');                

            cards.forEach(card => {

                card.style.display = 'block';            const pinData = {    createOverlay() {

            });

        }                title: title.trim(),        const overlay = document.createElement('div');

    }

}                description: description.trim(),        overlay.className = 'sidebar-overlay';



// Initialize Pinterest Boards functionality when DOM is loaded                imageUrl: imageUrl,        document.body.appendChild(overlay);

document.addEventListener('DOMContentLoaded', function() {

    console.log('DOM Content Loaded - Initializing Pinterest Boards');                tags: tagsArray        

    try {

        window.pinterestBoards = new PinterestBoards();            };        overlay.addEventListener('click', () => this.closeSidebar());

        console.log('Pinterest Boards initialized successfully');

    } catch (error) {                    

        console.error('Failed to initialize Pinterest Boards:', error);

    }            const response = await fetch(`http://localhost:3002/api/pins/boards/${boardId}/pins`, {        return overlay;

});

                method: 'POST',    }

console.log('Pinterest boards script loaded');
                headers: {    

                    'Authorization': `Bearer ${token}`,    changeView(view) {

                    'Content-Type': 'application/json'        const viewBtns = document.querySelectorAll('.view-btn');

                },        const container = document.getElementById('masonryContainer');

                body: JSON.stringify(pinData)        

            });        // Update active button

                    viewBtns.forEach(btn => btn.classList.remove('active'));

            if (response.ok) {        document.querySelector(`[data-view="${view}"]`).classList.add('active');

                document.querySelector('.modal-overlay').remove();        

                this.showToast('Pin created successfully!', 'success');        // Change layout

                        container.className = `${view}-container`;

                // Refresh the current view        this.currentView = view;

                await this.refreshCurrentView();        

                        // Apply different layouts

            } else {        switch (view) {

                const errorData = await response.json();            case 'masonry':

                throw new Error(errorData.message || 'Failed to create pin');                this.setupMasonryLayout();

            }                break;

        } catch (error) {            case 'grid':

            console.error('Error creating pin:', error);                this.setupGridLayout();

            this.showToast('Error creating pin. Please try again.', 'error');                break;

        }            case 'list':

    }                this.setupListLayout();

                    break;

    async refreshBoardsView() {        }

        const container = document.getElementById('masonryContainer');        

        if (container && this.currentNavView === 'boards') {        this.showToast(`Switched to ${view} view`, 'success');

            await this.loadBoardsView(container);    }

        }    

    }    setupGridLayout() {

            const container = document.getElementById('masonryContainer');

    async refreshCurrentView() {        if (!container) return;

        const container = document.getElementById('masonryContainer');        

        if (!container) return;        // Remove masonry-specific styles and apply grid

                container.style.columns = 'unset';

        switch (this.currentNavView) {        container.style.columnGap = 'unset';

            case 'boards':        container.style.display = 'grid';

                await this.loadBoardsView(container);        container.style.gridTemplateColumns = 'repeat(auto-fill, minmax(250px, 1fr))';

                break;        container.style.gap = '20px';

            case 'pins':        container.style.padding = '20px';

                await this.loadPinsView(container);        

                break;        // Reset card styles for grid

            default:        const cards = container.querySelectorAll('.pinterest-card');

                await this.loadBoardsView(container);        cards.forEach((card, index) => {

        }            card.style.breakInside = 'unset';

    }            card.style.marginBottom = '0';

                card.style.animationDelay = `${index * 0.05}s`;

    async loadBoardsForPinSelection() {            card.style.animation = 'cardFadeIn 0.3s ease forwards';

        const select = document.getElementById('pinBoard');        });

        if (!select) return;    }

            

        try {    setupListLayout() {

            const token = localStorage.getItem('token');        const container = document.getElementById('masonryContainer');

            const response = await fetch('http://localhost:3002/api/boards', {        if (!container) return;

                headers: { 'Authorization': `Bearer ${token}` }        

            });        // Apply list layout

                    container.style.columns = 'unset';

            if (response.ok) {        container.style.columnGap = 'unset';

                const data = await response.json();        container.style.display = 'block';

                const boards = data.boards || [];        container.style.gridTemplateColumns = 'unset';

                        container.style.gap = 'unset';

                select.innerHTML = '<option value="">Select a board...</option>';        container.style.padding = '20px';

                boards.forEach(board => {        

                    const option = document.createElement('option');        // Modify cards for list view

                    option.value = board._id;        const cards = container.querySelectorAll('.pinterest-card');

                    option.textContent = board.title;        cards.forEach((card, index) => {

                    select.appendChild(option);            card.style.breakInside = 'unset';

                });            card.style.marginBottom = '16px';

            }            card.style.display = 'flex';

        } catch (error) {            card.style.flexDirection = 'row';

            console.error('Error loading boards:', error);            card.style.height = '120px';

            select.innerHTML = '<option value="">Error loading boards</option>';            card.style.animationDelay = `${index * 0.05}s`;

        }            card.style.animation = 'cardSlideIn 0.3s ease forwards';

    }            

                // Adjust card image for list view

    // Toast notification system            const cardImage = card.querySelector('.card-image');

    showToast(message, type = 'info') {            if (cardImage) {

        // Remove existing toast                cardImage.style.width = '120px';

        const existingToast = document.querySelector('.toast');                cardImage.style.height = '120px';

        if (existingToast) {                cardImage.style.flexShrink = '0';

            existingToast.remove();            }

        }            

                    // Adjust card content for list view

        const toast = document.createElement('div');            const cardContent = card.querySelector('.card-content');

        toast.className = `toast toast-${type}`;            if (cardContent) {

        toast.innerHTML = `                cardContent.style.flex = '1';

            <div class="toast-content">                cardContent.style.padding = '16px';

                <span class="toast-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>                cardContent.style.display = 'flex';

                <span class="toast-message">${message}</span>                cardContent.style.flexDirection = 'column';

            </div>                cardContent.style.justifyContent = 'center';

        `;            }

                });

        document.body.appendChild(toast);    }

            

        // Show toast with animation    setupMasonryLayout() {

        setTimeout(() => toast.classList.add('active'), 10);        const container = document.getElementById('masonryContainer');

                if (!container) return;

        // Auto hide toast after 3 seconds        

        setTimeout(() => {        // Reset to masonry layout

            toast.classList.remove('active');        container.style.display = 'block';

            setTimeout(() => toast.remove(), 300);        container.style.columns = '4';

        }, 3000);        container.style.columnGap = '20px';

    }        container.style.padding = '20px';

            container.style.gridTemplateColumns = 'unset';

    // Profile functionality (existing methods)        container.style.gap = 'unset';

    async loadUserProfile() {        

        try {        // Reset card styles for masonry

            const token = localStorage.getItem('token');        const cards = container.querySelectorAll('.pinterest-card');

            if (!token) {        cards.forEach((card, index) => {

                console.error('No token found, redirecting to login');            card.style.breakInside = 'avoid';

                window.location.href = 'login.html';            card.style.marginBottom = '20px';

                return;            card.style.display = 'block';

            }            card.style.flexDirection = 'unset';

                        card.style.height = 'auto';

            const response = await fetch('http://localhost:3002/api/auth/profile', {            card.style.animationDelay = `${index * 0.1}s`;

                headers: {            card.style.animation = 'cardFadeIn 0.5s ease forwards';

                    'Authorization': `Bearer ${token}`            

                }            // Reset card image

            });            const cardImage = card.querySelector('.card-image');

                        if (cardImage) {

            if (response.ok) {                cardImage.style.width = '100%';

                const userData = await response.json();                cardImage.style.height = 'auto';

                console.log('User profile loaded:', userData);                cardImage.style.flexShrink = 'unset';

                this.updateProfileDisplay(userData);            }

            } else {            

                console.error('Failed to load profile');            // Reset card content

                if (response.status === 401) {            const cardContent = card.querySelector('.card-content');

                    localStorage.removeItem('token');            if (cardContent) {

                    window.location.href = 'login.html';                cardContent.style.flex = 'unset';

                }                cardContent.style.padding = '16px';

            }                cardContent.style.display = 'block';

        } catch (error) {                cardContent.style.flexDirection = 'unset';

            console.error('Error loading user profile:', error);                cardContent.style.justifyContent = 'unset';

        }            }

    }        });

            

    updateProfileDisplay(userData) {        // Responsive columns

        try {        if (window.innerWidth <= 768) {

            const profileName = document.getElementById('profileName');            container.style.columns = '2';

            const profileUsername = document.getElementById('profileUsername');        } else if (window.innerWidth <= 1024) {

            const profileBio = document.getElementById('profileBio');            container.style.columns = '3';

            const profileAvatar = document.getElementById('profileAvatar');        }

            const followersCount = document.getElementById('followersCount');    }

            const followingCount = document.getElementById('followingCount');    

                switchNavView(view) {

            console.log('Updating profile elements:', {        const navItems = document.querySelectorAll('.profile-nav-item');

                profileName: !!profileName,        

                profileUsername: !!profileUsername,        // Update active nav item

                profileBio: !!profileBio,        navItems.forEach(item => item.classList.remove('active'));

                profileAvatar: !!profileAvatar        document.querySelector(`[data-view="${view}"]`).classList.add('active');

            });        

                    // Load content based on view

            if (profileName) profileName.textContent = userData.name || 'User Name';        this.loadViewContent(view);

            if (profileUsername) profileUsername.textContent = `@${userData.username || 'username'}`;    }

            if (profileBio) profileBio.textContent = userData.bio || 'Bio not set';    

            if (profileAvatar) {    loadViewContent(view) {

                profileAvatar.src = userData.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face';        const container = document.getElementById('masonryContainer');

            }        

            if (followersCount) followersCount.textContent = userData.followers?.length || 0;        switch (view) {

            if (followingCount) followingCount.textContent = userData.following?.length || 0;            case 'boards':

                            this.loadBoardsView(container);

            console.log('Profile display updated successfully');                break;

        } catch (error) {            case 'pins':

            console.error('Error updating profile display:', error);                this.loadPinsView(container);

        }                break;

    }            case 'liked':

                    this.loadLikedView(container);

    toggleProfileEdit(isEditing) {                break;

        console.log('Toggle profile edit:', isEditing);            case 'following':

        this.isEditingProfile = isEditing;                this.loadFollowingView(container);

                        break;

        try {            case 'activity':

            const displayElements = document.querySelectorAll('.profile-display');                this.loadActivityView(container);

            const editElements = document.querySelectorAll('.profile-edit');                break;

            const editBtn = document.getElementById('editProfileBtn');            case 'settings':

            const editActions = document.getElementById('editActions');                this.loadSettingsView(container);

                            break;

            console.log('Profile edit elements found:', {        }

                displayElements: displayElements.length,    }

                editElements: editElements.length,    

                editBtn: !!editBtn,    async loadBoardsView(container) {

                editActions: !!editActions        try {

            });            const token = localStorage.getItem('token');

                        if (!token) {

            if (isEditing) {                window.location.href = 'login.html';

                displayElements.forEach(el => el.style.display = 'none');                return;

                editElements.forEach(el => el.style.display = 'block');            }

                if (editBtn) editBtn.style.display = 'none';

                if (editActions) editActions.style.display = 'flex';            // Show loading state

                            container.innerHTML = '<div class="loading">Loading your boards...</div>';

                // Pre-fill edit fields

                this.prefillEditFields();            // Fetch user's boards from API

            } else {            const response = await fetch('http://localhost:3002/api/boards', {

                displayElements.forEach(el => el.style.display = 'block');                headers: { 'Authorization': `Bearer ${token}` }

                editElements.forEach(el => el.style.display = 'none');            });

                if (editBtn) editBtn.style.display = 'inline-block';

                if (editActions) editActions.style.display = 'none';            if (!response.ok) {

            }                throw new Error('Failed to fetch boards');

                        }

            console.log('Profile edit toggle completed');

        } catch (error) {            const data = await response.json();

            console.error('Error toggling profile edit:', error);            const boards = data.boards || [];

        }

    }            if (boards.length === 0) {

                    container.innerHTML = `

    prefillEditFields() {                    <div class="empty-state" style="text-align: center; padding: 60px 20px; color: #627d98; grid-column: 1 / -1;">

        try {                        <div style="font-size: 48px; margin-bottom: 16px;">📋</div>

            const profileName = document.getElementById('profileName');                        <h3 style="color: #2c3e50; margin-bottom: 8px;">No boards yet</h3>

            const profileBio = document.getElementById('profileBio');                        <p>Create your first board to get started!</p>

            const editNameInput = document.getElementById('editName');                        <button class="btn btn-primary" onclick="pinterestBoards.createBoard()" style="margin-top: 16px;">+ Create Board</button>

            const editBioInput = document.getElementById('editBio');                    </div>

                            `;

            if (profileName && editNameInput) {                return;

                editNameInput.value = profileName.textContent;            }

            }

            if (profileBio && editBioInput) {            // Render real boards

                editBioInput.value = profileBio.textContent;            container.innerHTML = boards.map((board, index) => `

            }                <div class="pinterest-card" data-category="user-board" style="animation: fadeInUp 0.5s ease ${index * 0.1}s both;">

                                <div class="card-image">

            console.log('Edit fields pre-filled');                        ${board.coverImage ? 

        } catch (error) {                            `<img src="${board.coverImage}" alt="${this.escapeHtml(board.title)}" loading="lazy">` :

            console.error('Error pre-filling edit fields:', error);                            `<div style="width: 100%; height: 250px; background: linear-gradient(135deg, ${this.getRandomGradient()}); display: flex; align-items: center; justify-content: center; color: white; font-size: 48px;">${this.getBoardIcon(board.title)}</div>`

        }                        }

    }                        <div class="card-overlay">

                                <button class="card-action-btn save-btn" onclick="pinterestBoards.viewBoard('${board._id}')">�️</button>

    async saveProfile() {                            <button class="card-action-btn share-btn">🔗</button>

        console.log('Saving profile...');                            <button class="card-action-btn more-btn">⋯</button>

                                </div>

        try {                    </div>

            const editNameInput = document.getElementById('editName');                    <div class="card-content">

            const editBioInput = document.getElementById('editBio');                        <h3>${this.escapeHtml(board.title)}</h3>

                                    <p>${this.escapeHtml(board.description || 'No description')}</p>

            if (!editNameInput || !editBioInput) {                        <div class="card-stats">

                console.error('Edit input fields not found');                            <span>${board.pins?.length || 0} pins</span>

                return;                            <span>•</span>

            }                            <span>${board.privacy === 'private' ? '🔒 Private' : '🌍 Public'}</span>

                                    </div>

            const profileData = {                    </div>

                name: editNameInput.value,                </div>

                bio: editBioInput.value            `).join('');

            };

                    } catch (error) {

            const token = localStorage.getItem('token');            console.error('Error loading boards:', error);

            if (!token) {            container.innerHTML = `

                window.location.href = 'login.html';                <div class="error-state" style="text-align: center; padding: 60px 20px; color: #e74c3c; grid-column: 1 / -1;">

                return;                    <div style="font-size: 48px; margin-bottom: 16px;">❌</div>

            }                    <h3>Error loading boards</h3>

                                <p>Please try again later</p>

            const response = await fetch('http://localhost:3002/api/auth/profile', {                    <button class="btn btn-primary" onclick="location.reload()" style="margin-top: 16px;">Refresh</button>

                method: 'PUT',    }

                headers: {    

                    'Authorization': `Bearer ${token}`,    // Helper methods for board rendering

                    'Content-Type': 'application/json'    getRandomGradient() {

                },        const gradients = [

                body: JSON.stringify(profileData)            '#4a90e2 0%, #2980b9 100%',

            });            '#ff6b6b 0%, #ffa726 100%',

                        '#4ecdc4 0%, #44a08d 100%',

            if (response.ok) {            '#667eea 0%, #764ba2 100%',

                const updatedUser = await response.json();            '#f093fb 0%, #f5576c 100%',

                console.log('Profile updated successfully:', updatedUser);            '#4facfe 0%, #00f2fe 100%'

                        ];

                this.updateProfileDisplay(updatedUser);        return gradients[Math.floor(Math.random() * gradients.length)];

                this.toggleProfileEdit(false);    }

                

                // Show success message    getBoardIcon(title) {

                this.showToast('Profile updated successfully!', 'success');        const lowerTitle = title.toLowerCase();

            } else {        if (lowerTitle.includes('travel')) return '✈️';

                console.error('Failed to update profile');        if (lowerTitle.includes('food')) return '🍽️';

                this.showToast('Failed to update profile', 'error');        if (lowerTitle.includes('design')) return '🎨';

            }        if (lowerTitle.includes('fitness')) return '💪';

        } catch (error) {        if (lowerTitle.includes('home')) return '🏠';

            console.error('Error saving profile:', error);        if (lowerTitle.includes('work') || lowerTitle.includes('project')) return '�';

            this.showToast('Error saving profile', 'error');        if (lowerTitle.includes('photo')) return '�';

        }        return '📋';

    }    }

    

    setupMasonryLayout() {    escapeHtml(text) {

        console.log('Setting up masonry layout...');        const div = document.createElement('div');

        try {        div.textContent = text;

            // Initialize masonry layout for boards/pins        return div.innerHTML;

            const container = document.getElementById('masonryContainer');    }

            if (container) {

                // Load default view (boards)    viewBoard(boardId) {

                this.loadBoardsView(container);        window.location.href = `board-detail.html?id=${boardId}`;

            }    }

            console.log('Masonry layout setup completed');    

        } catch (error) {    async loadPinsView(container) {

            console.error('Error setting up masonry layout:', error);        try {

        }            const token = localStorage.getItem('token');

    }            if (!token) {

                    window.location.href = 'login.html';

    setupResponsiveDesign() {                return;

        console.log('Setting up responsive design...');            }

        try {

            // Handle window resize for masonry layout            // Show loading state

            window.addEventListener('resize', () => {            container.innerHTML = '<div class="loading">Loading your pins...</div>';

                // Debounce resize events

                clearTimeout(this.resizeTimeout);            // Fetch user's pins from API

                this.resizeTimeout = setTimeout(() => {            const response = await fetch('http://localhost:3002/api/pins', {

                    this.refreshMasonryLayout();                headers: { 'Authorization': `Bearer ${token}` }

                }, 300);            });

            });

            console.log('Responsive design setup completed');            if (!response.ok) {

        } catch (error) {                throw new Error('Failed to fetch pins');

            console.error('Error setting up responsive design:', error);            }

        }

    }            const data = await response.json();

                const pins = data.pins || [];

    refreshMasonryLayout() {

        // Re-calculate masonry layout after resize            if (pins.length === 0) {

        const container = document.getElementById('masonryContainer');                container.innerHTML = `

        if (container) {                    <div class="empty-state" style="text-align: center; padding: 60px 20px; color: #627d98; grid-column: 1 / -1;">

            // Trigger layout recalculation                        <div style="font-size: 48px; margin-bottom: 16px;">📌</div>

            container.style.height = 'auto';                        <h3 style="color: #2c3e50; margin-bottom: 8px;">No pins yet</h3>

        }                        <p>Upload your first pin to get started!</p>

    }                        <button class="btn btn-primary" onclick="pinterestBoards.uploadPin()" style="margin-top: 16px;">+ Upload Pin</button>

                        </div>

    toggleSidebar() {                `;

        console.log('Toggling sidebar...');                return;

        this.isSidebarOpen = !this.isSidebarOpen;            }

        

        const sidebar = document.querySelector('.sidebar');            // Render real pins

        const mainContent = document.querySelector('.main-content');            container.innerHTML = pins.map((pin, index) => `

                        <div class="pinterest-card" data-category="user-pin" style="animation: fadeInUp 0.5s ease ${index * 0.1}s both;">

        if (sidebar) {                    <div class="card-image">

            sidebar.classList.toggle('open', this.isSidebarOpen);                        <img src="${pin.imageUrl}" alt="${this.escapeHtml(pin.title)}" loading="lazy">

        }                        <div class="card-overlay">

        if (mainContent) {                            <button class="card-action-btn save-btn">💾</button>

            mainContent.classList.toggle('sidebar-open', this.isSidebarOpen);                            <button class="card-action-btn share-btn">🔗</button>

        }                            <button class="card-action-btn more-btn">⋯</button>

    }                        </div>

                        </div>

    switchView(view) {                    <div class="card-content">

        console.log('Switching view to:', view);                        <h3>${this.escapeHtml(pin.title)}</h3>

        this.currentView = view;                        <p>${this.escapeHtml(pin.description || 'No description')}</p>

                                <div class="card-stats">

        // Update active view button                            <span>Board: ${pin.board?.title || 'Unknown'}</span>

        document.querySelectorAll('.view-toggle button').forEach(btn => {                            <span>•</span>

            btn.classList.remove('active');                            <span>${this.getCredibilityText(pin.credibility)}</span>

        });                        </div>

        document.querySelector(`[data-view="${view}"]`)?.classList.add('active');                    </div>

                        </div>

        // Apply view-specific styling            `).join('');

        const container = document.getElementById('masonryContainer');

        if (container) {        } catch (error) {

            container.className = `masonry-container ${view}-view`;            console.error('Error loading pins:', error);

        }            container.innerHTML = `

    }                <div class="error-state" style="text-align: center; padding: 60px 20px; color: #e74c3c; grid-column: 1 / -1;">

                        <div style="font-size: 48px; margin-bottom: 16px;">❌</div>

    handleSearch(query) {                    <h3>Error loading pins</h3>

        console.log('Searching for:', query);                    <p>Please try again later</p>

        // Implement search functionality                    <button class="btn btn-primary" onclick="location.reload()" style="margin-top: 16px;">Refresh</button>

        // Filter current view based on search query                </div>

    }            `;

}        }

    }

// Initialize Pinterest Boards functionality when DOM is loaded

document.addEventListener('DOMContentLoaded', function() {    getCredibilityText(score) {

    console.log('DOM Content Loaded - Initializing Pinterest Boards');        if (score >= 0.8) return 'High Credibility';

    try {        if (score >= 0.5) return 'Medium Credibility';

        window.pinterestBoards = new PinterestBoards();        return 'Low Credibility';

        console.log('Pinterest Boards initialized successfully');    }

    } catch (error) {    

        console.error('Failed to initialize Pinterest Boards:', error);    loadLikedView(container) {

    }        container.innerHTML = `

});            <div class="view-message">

                <h3>Liked Pins</h3>

console.log('Pinterest boards script loaded');                <p>Pins you've liked will appear here</p>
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
    
    async createBoard() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Create New Board</h2>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">&times;</button>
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
                        <input type="file" id="boardImageInput" accept="image/*" style="display: none;" onchange="this.parentNode.querySelector('img').src = URL.createObjectURL(this.files[0]); this.parentNode.querySelector('img').style.display = 'block'; this.parentNode.querySelector('.upload-placeholder').style.display = 'none';">
                    </div>
                    
                    <div class="form-group">
                        <label for="boardPrivacy">Privacy</label>
                        <select id="boardPrivacy">
                            <option value="public">Public - Anyone can see this board</option>
                            <option value="private">Private - Only you can see this board</option>
                        </select>
                    </div>
                    
                    <div class="modal-actions">
                        <button type="button" class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Create Board</button>
                    </div>
                </form>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Handle form submission
        document.getElementById('createBoardForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleCreateBoard(e);
        });
        
        // Show modal with animation
        setTimeout(() => modal.classList.add('active'), 10);
    }

    async handleCreateBoard(e) {
        const title = document.getElementById('boardName').value;
        const description = document.getElementById('boardDescription').value;
        const privacy = document.getElementById('boardPrivacy').value;
        const imageFile = document.getElementById('boardImageInput').files[0];
        
        if (!title.trim()) {
            this.showToast('Please enter a board name', 'error');
            return;
        }
        
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                window.location.href = 'login.html';
                return;
            }
            
            // For demo purposes, use a placeholder image URL if an image is selected
            let imageUrl = '';
            if (imageFile) {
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
                document.querySelector('.modal-overlay').remove();
                this.showToast('Board created successfully!', 'success');
                
                // Refresh the boards view
                await this.refreshBoardsView();
                
            } else {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create board');
            }
        } catch (error) {
            console.error('Error creating board:', error);
            this.showToast('Error creating board. Please try again.', 'error');
        }
    }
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