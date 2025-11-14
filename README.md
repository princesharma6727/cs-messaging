# Branch CS Messaging Web Application

A complete, scalable customer service messaging platform built for Branch to handle high volumes of customer inquiries with intelligent urgency detection, real-time updates, and multi-agent support.

## 🌟 Features

### Core Features
- ✅ **Multi-Agent Support** - Multiple agents can log in and respond to messages simultaneously
- ✅ **Real-Time Updates** - Socket.io powered real-time message updates across all connected agents
- ✅ **Urgency Detection** - Intelligent keyword-based system to flag urgent messages (loan approval, disbursement, payment issues, etc.)
- ✅ **Advanced Search** - Search messages by content or customer ID
- ✅ **Customer Information Dashboard** - View detailed customer profiles with message history and statistics
- ✅ **Canned Messages** - Pre-configured quick responses categorized by topic (Loan Approval, Payment, Account Issues, etc.)
- ✅ **Status Management** - Track message states (Pending, In Progress, Responded)
- ✅ **Customer Portal** - Web form for customers to submit new messages
- ✅ **REST API** - Complete API for programmatic message submission
- ✅ **Filtering** - Filter by urgency, status, and search queries

### Technical Highlights
- Modern, responsive UI built with React and Tailwind CSS
- SQLite database with optimized indexes for fast queries
- Express.js REST API with Socket.io for real-time communication
- Automatic CSV data import with urgency detection
- Beautiful gradient design with intuitive UX

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional) - [Download here](https://git-scm.com/)

### Checking Prerequisites

```bash
node --version   # Should show v16.0.0 or higher
npm --version    # Should show 8.0.0 or higher
```

## 🚀 Installation & Setup

### Step 1: Extract/Clone the Project

If you received this as a ZIP file, extract it to your desired location.

### Step 2: Install Dependencies

Open your terminal/command prompt and navigate to the project directory:

```bash
cd path/to/branch-cs-messaging
```

Install all dependencies (this will install both backend and frontend dependencies):

```bash
npm run install-all
```

Alternatively, you can install them separately:

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### Step 3: Prepare the CSV Data

Make sure the `GeneralistRails_Project_MessageData.csv` file is in the root directory of the project. The application will automatically import this data on first startup.

### Step 4: Start the Application

From the root directory, run:

```bash
npm run dev
```

This will start both the backend server and frontend development server.

You should see:
```
Server running on port 5000
Frontend should connect to: http://localhost:5000

VITE v5.0.12  ready in 500 ms

  ➜  Local:   http://localhost:3000/
```

### Step 5: Access the Application

Open your browser and navigate to:

**Agent Portal**: http://localhost:3000
**Customer Portal**: Click "Customer Portal →" button on the login page

## 📖 Usage Guide

### For Agents

1. **Login**
   - Enter your name on the login screen (no password required for demo)
   - Click "Start Session"

2. **Dashboard Overview**
   - Top stats bar shows: Total Messages, Urgent Messages, Pending, and Responded
   - Left sidebar displays the message list with filters
   - Main panel shows selected message details and customer information

3. **Filtering Messages**
   - Use the "Show only urgent" checkbox to filter urgent messages
   - Use the dropdown to filter by status (All, Pending, In Progress, Responded)
   - Use the search bar to find specific messages or customers

4. **Responding to Messages**
   - Click on any message in the left sidebar
   - View customer information and message history
   - Type your response in the text area
   - Click "Canned Messages" for quick pre-written responses
   - Click "Send" to submit your response
   - Change message status using the dropdown in the header

5. **Real-Time Updates**
   - New messages appear instantly in the sidebar
   - Other agents' responses are reflected in real-time
   - Browser notifications for new messages (if enabled)

### For Customers

1. **Submit a Message**
   - Click "Customer Portal →" from the agent login page
   - Enter your Customer ID
   - Type your message
   - Click "Send Message"
   - Your message will appear instantly in all connected agents' dashboards

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Get All Messages
```http
GET /api/messages
```

**Response:**
```json
[
  {
    "id": "uuid",
    "user_id": 208,
    "timestamp": "2017-02-01 19:29:05",
    "message_body": "Message text...",
    "is_urgent": 1,
    "urgency_keywords": "loan approval, urgent",
    "status": "pending",
    "response": null,
    "responded_by": null,
    "responded_at": null
  }
]
```

#### 2. Get Single Message
```http
GET /api/messages/:id
```

#### 3. Create New Message (Customer API)
```http
POST /api/messages/new
Content-Type: application/json

{
  "user_id": "12345",
  "message_body": "I need help with my loan application"
}
```

**Response:**
```json
{
  "id": "uuid",
  "user_id": 12345,
  "timestamp": "2025-11-05T10:30:00.000Z",
  "message_body": "I need help with my loan application",
  "is_urgent": 1,
  "urgency_keywords": "loan, application",
  "status": "pending"
}
```

#### 4. Update Message Status
```http
PATCH /api/messages/:id/status
Content-Type: application/json

{
  "status": "in_progress"
}
```

#### 5. Add Response to Message
```http
POST /api/messages/:id/respond
Content-Type: application/json

{
  "response": "Thank you for reaching out...",
  "agent_name": "John Doe"
}
```

#### 6. Get Customer Information
```http
GET /api/customers/:userId
```

**Response:**
```json
{
  "user_id": 208,
  "message_count": 5,
  "urgent_count": 3,
  "first_message": "2017-02-01T19:05:45.000Z",
  "last_message": "2017-02-01T19:29:05.000Z",
  "response_rate": 60
}
```

### Using Postman

Import the provided `Branch_CS_API.postman_collection.json` file into Postman to test all API endpoints.

**Quick Postman Test:**
1. Open Postman
2. Create a new POST request to `http://localhost:5000/api/messages/new`
3. Set Body to `raw` and `JSON`
4. Paste:
```json
{
  "user_id": "99999",
  "message_body": "I urgently need my loan disbursed today!"
}
```
5. Send the request
6. Check your agent dashboard - the message should appear instantly!

## 🏗️ Project Structure

```
branch-cs-messaging/
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx           # Agent login page
│   │   │   ├── Dashboard.jsx       # Main dashboard container
│   │   │   ├── Header.jsx          # Top navigation bar
│   │   │   ├── StatsBar.jsx        # Statistics display
│   │   │   ├── MessageList.jsx     # Message list sidebar
│   │   │   ├── MessageDetail.jsx   # Message details panel
│   │   │   ├── CannedMessages.jsx  # Pre-written responses
│   │   │   └── CustomerMessageForm.jsx  # Customer portal
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # React entry point
│   │   └── index.css               # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── server/                          # Backend Node.js application
│   ├── routes/
│   │   ├── messages.js             # Message API routes
│   │   └── customers.js            # Customer API routes
│   ├── database.js                 # Database & data access layer
│   └── index.js                    # Express server & Socket.io
├── GeneralistRails_Project_MessageData.csv  # Initial data
├── package.json                    # Backend dependencies
├── .gitignore
└── README.md                       # This file
```

## 🎨 Features Deep Dive

### Urgency Detection

The system automatically detects urgent messages based on keywords:

**Urgency Keywords Include:**
- Loan-related: "loan approval", "disbursement", "rejected", "denied"
- Time-sensitive: "urgent", "emergency", "immediately", "asap"
- Access issues: "can't login", "cannot access", "locked out"
- Payment: "payment", "overdue", "late"
- Credit: "crb", "credit bureau", "credit report"
- General: "need help", "problem", "issue"

Messages containing these keywords are:
- Flagged with a red "Urgent" badge
- Sorted to the top of the message list
- Highlighted with an alert icon
- Tracked in the "Urgent" statistics counter

### Canned Messages

Pre-configured responses are organized into categories:

1. **Loan Approval** - Application status, approval notifications, additional info requests
2. **Payment & Repayment** - Payment confirmations, commitment acknowledgments, clearance notices
3. **Account Issues** - Technical problems, login issues, account updates
4. **General Support** - Greetings, patience requests, follow-ups

Agents can insert any canned message with one click, then customize before sending.

### Real-Time Functionality

Powered by Socket.io:
- **New Messages**: Instantly appear for all connected agents
- **Status Updates**: When one agent updates a status, all agents see the change
- **Responses**: Responses from any agent are immediately visible to others
- **Browser Notifications**: Desktop notifications for new messages (with permission)

### Multi-Agent Support

Multiple agents can work simultaneously:
- Each agent has their own session with their name
- All agents see the same messages in real-time
- Status changes and responses are attributed to the agent who made them
- No conflicts or race conditions

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Socket.io** - WebSocket library for real-time features
- **Better-SQLite3** - Fast, synchronous SQLite database
- **CSV Parser** - CSV file processing
- **UUID** - Unique ID generation

## 🐛 Troubleshooting

### Port Already in Use

If port 5000 or 3000 is already in use:

**Windows:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000
# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

Or change the port in `.env` file:
```
PORT=5001
```

### Database Issues

If you encounter database errors:

1. Stop the server
2. Delete `messages.db` file
3. Restart the server - it will recreate the database and import CSV data

### CSV Import Issues

If CSV data doesn't import:

1. Ensure `GeneralistRails_Project_MessageData.csv` is in the root directory
2. Check the file format (UTF-8 encoding)
3. Check server logs for specific error messages

### Real-Time Not Working

If messages don't update in real-time:

1. Check browser console for Socket.io connection errors
2. Ensure both frontend and backend are running
3. Verify firewall isn't blocking WebSocket connections
4. Try refreshing the browser page

## 📱 Browser Compatibility

The application works best on modern browsers:

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

For the best experience, please use the latest version of Chrome or Firefox.

## 🔒 Security Notes

**Important**: This is a demo application without authentication. In production, you should:

1. Add proper authentication and authorization
2. Implement HTTPS/WSS for secure connections
3. Add rate limiting to prevent abuse
4. Sanitize user inputs to prevent XSS attacks
5. Use environment variables for sensitive configuration
6. Implement CSRF protection
7. Add database access controls

## 📝 Future Enhancements

Potential improvements for production:

- [ ] Machine learning-based urgency detection
- [ ] Agent performance analytics dashboard
- [ ] Message assignment/routing system
- [ ] File attachment support
- [ ] Multi-language support
- [ ] Voice/video call integration
- [ ] Advanced reporting and analytics
- [ ] Customer satisfaction ratings
- [ ] Auto-response AI assistant
- [ ] Mobile app versions

## 🎥 Demo Video

A demo video walkthrough is included showing:
- Application setup and installation
- Agent portal features and functionality
- Customer portal usage
- Real-time updates demonstration
- Code architecture overview

## 📞 Support

For questions or issues during evaluation:

- Check the troubleshooting section above
- Review server logs in the terminal
- Check browser console for frontend errors
- Verify all prerequisites are met

## 📄 License

This project is created as a take-home exercise for Branch.

---

**Built with ❤️ for Branch - Passionate about Customer Service Excellence**


