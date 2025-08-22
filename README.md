# Real-Time Chat Application

A modern, responsive web-based chat application built with HTML, CSS, and JavaScript that provides real-time communication between users in various chat rooms.

## 🚀 Features

### User Authentication
- **User Registration**: Create new accounts with username, email, and password
- **User Login**: Secure authentication system
- **Username Uniqueness**: Prevents duplicate usernames and impersonation
- **Session Management**: Automatic login state persistence

### Chat Functionality
- **Real-Time Messaging**: Instant message delivery using WebSocket simulation
- **Message Formatting**: Support for bold (**text**), italics (*text*), and automatic link detection
- **Message Timestamps**: Each message shows when it was sent
- **User Attribution**: Clear identification of message senders
- **Message History**: Persistent message storage per room

### Room Management
- **Pre-built Rooms**: General Chat, Random, and Help & Support rooms
- **Custom Room Creation**: Users can create new chat rooms with descriptions
- **Room Selection**: Easy switching between different chat rooms
- **Room Information**: Display room descriptions and user counts

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient backgrounds and smooth animations
- **Real-Time Notifications**: Toast notifications for various events
- **Online User Tracking**: See who's currently online
- **Smooth Scrolling**: Automatic scroll to latest messages
- **Input Validation**: Prevents empty messages and ensures data integrity

### Security Features
- **Input Sanitization**: Prevents XSS attacks through message formatting
- **User Validation**: Ensures proper authentication before access
- **Session Security**: Secure logout and connection cleanup

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox, Grid, and animations
- **JavaScript (ES6+)**: Object-oriented programming with classes
- **Font Awesome**: Icon library for enhanced UI
- **WebSocket Simulation**: Real-time communication simulation

## 📁 Project Structure

```
chat-application/
├── index.html          # Main HTML file with chat interface
├── styles.css          # Comprehensive CSS styling
├── script.js           # JavaScript functionality
├── README.md           # This documentation file
└── Chat Application.docx.pdf  # Project requirements
```

## 🚀 How to Run

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software installation required

### Running the Application

1. **Download/Clone** the project files to your local machine
2. **Navigate** to the project directory
3. **Open** `index.html` in your web browser
   - Double-click the file, or
   - Drag and drop into your browser, or
   - Right-click and select "Open with" your preferred browser

### Alternative: Using a Local Server

For the best experience, you can run it on a local server:

1. **Using Python 3**:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser

2. **Using Node.js**:
   ```bash
   npx http-server
   ```
   Then open the provided URL in your browser

3. **Using Live Server (VS Code Extension)**:
   - Install the Live Server extension
   - Right-click on `index.html` and select "Open with Live Server"

## 📱 How to Use

### Getting Started

1. **Open the Application**: Launch `index.html` in your browser
2. **Choose Authentication**: Select either Login or Register tab
3. **Create Account/Login**: Fill in the required information
4. **Join a Chat Room**: Select from available rooms or create a new one
5. **Start Chatting**: Type your message and press Enter or click Send

### Authentication

- **Register**: Create a new account with unique username
- **Login**: Access existing account
- **Logout**: Secure logout with connection cleanup

### Chat Rooms

- **Join Room**: Click on any room in the sidebar
- **Create Room**: Click the + button to create custom rooms
- **Room Switching**: Easily switch between different rooms
- **Room Information**: View room descriptions and user counts

### Messaging

- **Send Message**: Type in the input field and press Enter or click Send
- **Text Formatting**:
  - `**bold text**` → **bold text**
  - `*italic text*` → *italic text*
  - URLs automatically become clickable links
- **Message History**: View all messages in the current room

### User Management

- **Online Users**: See who's currently online in the sidebar
- **User Status**: Green dots indicate online users
- **User Notifications**: Get notified when users join/leave

## 🎨 Customization

### Styling
- Modify `styles.css` to change colors, fonts, and layout
- Update CSS variables for consistent theming
- Adjust responsive breakpoints for different screen sizes

### Functionality
- Extend `script.js` to add new features
- Modify the `ChatApplication` class for custom behavior
- Add new message types and room features

### Adding Real WebSocket
To replace the WebSocket simulation with real WebSocket:

1. Update the `connectWebSocket()` method in `script.js`
2. Replace the simulated socket with actual WebSocket connection
3. Implement proper server communication

## 🔧 Browser Compatibility

- **Chrome**: 60+ ✅
- **Firefox**: 55+ ✅
- **Safari**: 12+ ✅
- **Edge**: 79+ ✅
- **Internet Explorer**: Not supported ❌

## 🚨 Known Limitations

- **WebSocket Simulation**: Currently uses simulated real-time communication
- **Data Persistence**: Messages are stored in memory (lost on page refresh)
- **User Sessions**: No server-side session management
- **File Sharing**: No file upload/download capabilities

## 🚀 Future Enhancements

- **Real WebSocket Server**: Implement actual WebSocket communication
- **Database Integration**: Persistent message and user storage
- **File Sharing**: Support for image and document sharing
- **Private Messaging**: Direct user-to-user communication
- **Message Encryption**: End-to-end encryption for privacy
- **Push Notifications**: Browser notifications for new messages
- **Mobile App**: Native mobile applications
- **Voice/Video Chat**: Real-time audio and video communication

## 🐛 Troubleshooting

### Common Issues

1. **Page Not Loading**:
   - Ensure all files are in the same directory
   - Check browser console for JavaScript errors
   - Verify file permissions

2. **Styling Issues**:
   - Clear browser cache
   - Check if CSS file is properly linked
   - Verify Font Awesome CDN access

3. **JavaScript Errors**:
   - Open browser developer tools (F12)
   - Check Console tab for error messages
   - Ensure JavaScript is enabled

4. **Responsive Issues**:
   - Test on different screen sizes
   - Check browser developer tools device simulation
   - Verify CSS media queries

### Performance Tips

- Use modern browsers for best performance
- Close unnecessary browser tabs
- Ensure stable internet connection
- Clear browser cache regularly

## 📄 License

This project is created for educational purposes as part of a chat application assignment.

## 👥 Contributing

This is a student project, but suggestions and improvements are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For technical support or questions:
- Check the browser console for error messages
- Review the code comments for implementation details
- Ensure all files are properly downloaded and in the same directory

## 🎯 Project Requirements Met

✅ **User Interface**: Intuitive and visually appealing design
✅ **Real-Time Communication**: WebSocket simulation for instant messaging
✅ **User Authentication**: Username-based authentication system
✅ **Chat Features**: Text messages with sender info and timestamps
✅ **Text Formatting**: Bold, italics, and automatic link detection
✅ **Room Management**: Create, join, and manage chat rooms
✅ **User Experience**: Smooth interactions and notifications
✅ **Security**: Input validation and user authentication
✅ **Responsive Design**: Works on all screen sizes
✅ **Edge Case Handling**: Empty messages, room selection, disconnections

---

**Note**: This application currently uses simulated WebSocket communication for demonstration purposes. In a production environment, you would implement actual WebSocket server communication for true real-time functionality.
#   c h a t - a p p l i c a t i o n  
 #   c h a t - a p p l i c a t i o n  
 