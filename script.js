class ChatApplication {
    constructor() {
        this.currentUser = null;
        this.currentRoom = null;
        this.rooms = [];
        this.onlineUsers = [];
        this.messages = {};
        this.socket = null;
        this.isConnected = false;
        
        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.loadDefaultRooms();
        this.checkAuthentication();
    }

    setupEventListeners() {
        document.getElementById('login-form').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('register-form').addEventListener('submit', (e) => this.handleRegister(e));
        
        document.getElementById('send-btn').addEventListener('click', () => this.sendMessage());
        document.getElementById('message-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        document.getElementById('create-room-btn').addEventListener('click', () => this.showCreateRoomModal());
        document.getElementById('create-room-form').addEventListener('submit', (e) => this.handleCreateRoom(e));
        
        document.querySelector('.close').addEventListener('click', () => this.hideCreateRoomModal());
        document.querySelector('.cancel-btn').addEventListener('click', () => this.hideCreateRoomModal());
        
        document.getElementById('logout-btn').addEventListener('click', () => this.logout());
        
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideCreateRoomModal();
            }
        });
    }

    // Authentication Functions
    async handleLogin(e) {
        e.preventDefault();
        const username = document.getElementById('login-username').value.trim();
        const password = document.getElementById('login-password').value;

        if (!username || !password) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        try {
            if (this.isUsernameTaken(username)) {
                this.showNotification('Username is already taken', 'error');
                return;
            }

            this.currentUser = {
                username: username,
                id: this.generateUserId(),
                isOnline: true
            };

            this.showNotification('Login successful!', 'success');
            this.initializeChat();
            
        } catch (error) {
            this.showNotification('Login failed: ' + error.message, 'error');
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const username = document.getElementById('register-username').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;

        if (!username || !email || !password || !confirmPassword) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match', 'error');
            return;
        }

        if (password.length < 6) {
            this.showNotification('Password must be at least 6 characters', 'error');
            return;
        }

        try {
            if (this.isUsernameTaken(username)) {
                this.showNotification('Username is already taken', 'error');
                return;
            }

            this.currentUser = {
                username: username,
                email: email,
                id: this.generateUserId(),
                isOnline: true
            };

            this.showNotification('Registration successful!', 'success');
            this.initializeChat();
            
        } catch (error) {
            this.showNotification('Registration failed: ' + error.message, 'error');
        }
    }

    isUsernameTaken(username) {
        return this.onlineUsers.some(user => user.username === username);
    }

    generateUserId() {
        return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Chat Initialization
    initializeChat() {
        document.getElementById('auth-section').style.display = 'none';
        document.getElementById('chat-section').style.display = 'flex';
        
        document.getElementById('current-user').textContent = this.currentUser.username;
        
        this.connectWebSocket();
        this.updateOnlineUsers();
        this.renderRooms();
    }

    connectWebSocket() {
        this.socket = {
            send: (data) => {
                setTimeout(() => {
                    this.handleIncomingMessage(JSON.parse(data));
                }, Math.random() * 1000);
            }
        };
        
        this.isConnected = true;
        this.addUserToOnlineList();
        this.broadcastUserJoin();
    }

    handleIncomingMessage(data) {
        switch (data.type) {
            case 'message':
                this.addMessage(data.message);
                break;
            case 'user_join':
                this.handleUserJoin(data.user);
                break;
            case 'user_leave':
                this.handleUserLeave(data.userId);
                break;
            case 'room_created':
                this.handleRoomCreated(data.room);
                break;
        }
    }

    // Message Handling
    sendMessage() {
        const messageInput = document.getElementById('message-input');
        const message = messageInput.value.trim();
        
        if (!message || !this.currentRoom) {
            return;
        }

        const messageData = {
            id: this.generateMessageId(),
            content: this.formatMessage(message),
            username: this.currentUser.username,
            userId: this.currentUser.id,
            roomId: this.currentRoom.id,
            timestamp: new Date(),
            type: 'message'
        };

        this.addMessage(messageData);
        
        this.socket.send(JSON.stringify({
            type: 'message',
            message: messageData
        }));

        messageInput.value = '';
    }

    addMessage(messageData) {
        if (!this.messages[messageData.roomId]) {
            this.messages[messageData.roomId] = [];
        }
        
        this.messages[messageData.roomId].push(messageData);
        
        if (this.currentRoom && this.currentRoom.id === messageData.roomId) {
            this.renderMessage(messageData);
        }
    }

    renderMessage(messageData) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageElement = document.createElement('div');
        const isOwnMessage = messageData.userId === this.currentUser.id;
        
        messageElement.className = `message ${isOwnMessage ? 'own' : ''}`;
        messageElement.innerHTML = `
            <div class="message-header">
                <span class="message-username">${messageData.username}</span>
                <span class="message-time">${this.formatTime(messageData.timestamp)}</span>
            </div>
            <div class="message-content">${messageData.content}</div>
        `;
        
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    formatMessage(message) {
        return message
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>');
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    generateMessageId() {
        return 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Room Management
    loadDefaultRooms() {
        this.rooms = [
            { id: 'general', name: 'General Chat', description: 'General discussion room', users: [] },
            { id: 'random', name: 'Random', description: 'Random topics and fun', users: [] },
            { id: 'help', name: 'Help & Support', description: 'Get help and support here', users: [] }
        ];
    }

    renderRooms() {
        const roomList = document.getElementById('room-list');
        roomList.innerHTML = '';
        
        this.rooms.forEach(room => {
            const roomElement = document.createElement('div');
            roomElement.className = 'room-item';
            roomElement.innerHTML = `
                <h4>${room.name}</h4>
                <p>${room.description}</p>
                <small>${room.users.length} users</small>
            `;
            
            roomElement.addEventListener('click', () => this.joinRoom(room));
            roomList.appendChild(roomElement);
        });
    }

    joinRoom(room) {
        if (this.currentRoom) {
            this.leaveRoom();
        }
        
        this.currentRoom = room;
        this.currentRoom.users.push(this.currentUser);
        
        document.getElementById('current-room').textContent = room.name;
        document.getElementById('message-input').disabled = false;
        document.getElementById('send-btn').disabled = false;
        
        this.updateRoomSelection();
        
        this.loadRoomMessages(room.id);
        
        const welcomeMessage = document.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.remove();
        }
        
        this.showNotification(`Joined ${room.name}`, 'success');
    }

    leaveRoom() {
        if (this.currentRoom) {
            const userIndex = this.currentRoom.users.findIndex(user => user.id === this.currentUser.id);
            if (userIndex > -1) {
                this.currentRoom.users.splice(userIndex, 1);
            }
            this.currentRoom = null;
        }
        
        document.getElementById('current-room').textContent = 'Select a room';
        document.getElementById('message-input').disabled = true;
        document.getElementById('send-btn').disabled = true;
        
        this.updateRoomSelection();
        this.showWelcomeMessage();
    }

    updateRoomSelection() {
        document.querySelectorAll('.room-item').forEach(item => {
            item.classList.remove('active');
        });
        
        if (this.currentRoom) {
            const activeRoomElement = Array.from(document.querySelectorAll('.room-item')).find(item => 
                item.querySelector('h4').textContent === this.currentRoom.name
            );
            if (activeRoomElement) {
                activeRoomElement.classList.add('active');
            }
        }
    }

    loadRoomMessages(roomId) {
        const messagesContainer = document.getElementById('chat-messages');
        messagesContainer.innerHTML = '';
        
        if (this.messages[roomId]) {
            this.messages[roomId].forEach(message => {
                this.renderMessage(message);
            });
        }
    }

    showWelcomeMessage() {
        const messagesContainer = document.getElementById('chat-messages');
        messagesContainer.innerHTML = `
            <div class="welcome-message">
                <i class="fas fa-hand-wave"></i>
                <h3>Welcome to Chat Application!</h3>
                <p>Select a chat room from the sidebar to start chatting.</p>
            </div>
        `;
    }

    // Create Room Modal
    showCreateRoomModal() {
        document.getElementById('create-room-modal').style.display = 'block';
    }

    hideCreateRoomModal() {
        document.getElementById('create-room-modal').style.display = 'none';
        document.getElementById('create-room-form').reset();
    }

    handleCreateRoom(e) {
        e.preventDefault();
        const roomName = document.getElementById('room-name').value.trim();
        const roomDescription = document.getElementById('room-description').value.trim();
        
        if (!roomName) {
            this.showNotification('Please enter a room name', 'error');
            return;
        }
        
        const newRoom = {
            id: 'room_' + Date.now(),
            name: roomName,
            description: roomDescription || 'No description',
            users: [],
            createdBy: this.currentUser.username,
            createdAt: new Date()
        };
        
        this.rooms.push(newRoom);
        this.renderRooms();
        this.hideCreateRoomModal();
        this.showNotification(`Room "${roomName}" created successfully!`, 'success');
        
        this.socket.send(JSON.stringify({
            type: 'room_created',
            room: newRoom
        }));
    }

    // User Management
    addUserToOnlineList() {
        if (!this.onlineUsers.find(user => user.id === this.currentUser.id)) {
            this.onlineUsers.push(this.currentUser);
        }
        this.updateOnlineUsers();
    }

    handleUserJoin(user) {
        if (!this.onlineUsers.find(u => u.id === user.id)) {
            this.onlineUsers.push(user);
            this.updateOnlineUsers();
            this.showNotification(`${user.username} joined the chat`, 'info');
        }
    }

    handleUserLeave(userId) {
        const userIndex = this.onlineUsers.findIndex(user => user.id === userId);
        if (userIndex > -1) {
            const user = this.onlineUsers[userIndex];
            this.onlineUsers.splice(userIndex, 1);
            this.updateOnlineUsers();
            this.showNotification(`${user.username} left the chat`, 'info');
        }
    }

    updateOnlineUsers() {
        const onlineUsersList = document.getElementById('online-users-list');
        onlineUsersList.innerHTML = '';
        
        this.onlineUsers.forEach(user => {
            const userElement = document.createElement('div');
            userElement.className = 'user-item';
            userElement.innerHTML = `
                <div class="user-status"></div>
                <span>${user.username}</span>
            `;
            onlineUsersList.appendChild(userElement);
        });
    }

    broadcastUserJoin() {
        this.socket.send(JSON.stringify({
            type: 'user_join',
            user: this.currentUser
        }));
    }

    // Utility Functions
    showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification ${type} show`;
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    logout() {
        if (this.currentRoom) {
            this.leaveRoom();
        }
        
        if (this.socket) {
            this.socket.close();
        }
        
        this.currentUser = null;
        this.currentRoom = null;
        this.isConnected = false;
        this.onlineUsers = [];
        this.messages = {};
        
        document.getElementById('chat-section').style.display = 'none';
        document.getElementById('auth-section').style.display = 'flex';
        document.getElementById('login-form').reset();
        document.getElementById('register-form').reset();
        
        this.showNotification('Logged out successfully', 'success');
    }

    checkAuthentication() {
        const savedUser = localStorage.getItem('chatUser');
        if (savedUser) {
            try {
                this.currentUser = JSON.parse(savedUser);
                this.initializeChat();
            } catch (error) {
                localStorage.removeItem('chatUser');
            }
        }
    }
}

function showTab(tabName) {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    forms.forEach(form => form.style.display = 'none');
    
    event.target.classList.add('active');
    document.getElementById(tabName + '-form').style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
    new ChatApplication();
});

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.title = 'Chat App - Away';
    } else {
        document.title = 'Real-Time Chat Application';
    }
});

window.addEventListener('beforeunload', () => {
    if (window.chatApp && window.chatApp.socket) {
        window.chatApp.socket.close();
    }
});
