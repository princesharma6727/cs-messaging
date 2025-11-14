# ⚡ Quick Start Guide

Get the Branch CS Messaging application running in under 5 minutes!

## 📋 Prerequisites

- Node.js 16+ installed
- npm installed
- Terminal/Command Prompt

## 🚀 Installation (3 Commands)

```bash
# 1. Install all dependencies (backend + frontend)
npm run install-all

# 2. Verify setup (optional but recommended)
npm run verify

# 3. Start the application
npm run dev
```

That's it! 🎉

## 🌐 Access the Application

Once running, open your browser:

- **Agent Portal**: http://localhost:3000
- **Customer Portal**: Click "Customer Portal →" button

## 🎯 First Steps

### As an Agent:

1. **Login**
   - Enter any name (e.g., "John Doe")
   - Click "Start Session"

2. **View Messages**
   - See 100 imported messages from CSV
   - Urgent messages flagged in red
   - Click any message to view details

3. **Respond to a Message**
   - Click a message
   - View customer information
   - Type a response (or use "Canned Messages")
   - Click "Send"

### Test Real-Time:

1. **Open Customer Portal** (in another tab/window)
2. **Submit a test message**:
   - Customer ID: `99999`
   - Message: `I urgently need help with my loan!`
3. **Watch it appear instantly** in Agent Portal! ✨

## 📱 Quick Feature Tour

### Essential Features (Try These First):

- ✅ **Search**: Type "loan" in search bar
- ✅ **Filter**: Check "Show only urgent"  
- ✅ **Customer Info**: Click a message, see customer stats
- ✅ **Canned Messages**: Click button, select pre-written response
- ✅ **Status**: Change dropdown from "Pending" to "In Progress"

### Advanced Features (Try These Next):

- ✅ **Multi-Agent**: Open incognito window, login as "Agent 2"
- ✅ **Real-Time**: Have Agent 1 respond, watch Agent 2 see it
- ✅ **API**: Use Postman with `Branch_CS_API.postman_collection.json`

## 🧪 Quick Test Scenarios

### Test 1: Urgency Detection
**Customer Message**: "My loan application was rejected! I need approval immediately!"
**Expected**: Message flagged as urgent, keywords highlighted

### Test 2: Real-Time
**Action**: Submit message from Customer Portal
**Expected**: Appears instantly in Agent Portal

### Test 3: Multi-Agent
**Action**: Open 2 agent sessions, respond in one
**Expected**: Other agent sees response immediately

## 🛠️ Troubleshooting

### Port Already in Use?
```bash
# Find and kill process on port 5000 or 3000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Database Issues?
```bash
# Reset database and reimport CSV
npm run reset-db
```

### Dependencies Not Installing?
```bash
# Clear cache and reinstall
npm run clean
npm run install-all
```

## 📚 Next Steps

Once you're up and running:

1. **Read Full Documentation**
   - `README.md` - Comprehensive guide
   - `FEATURES.md` - All features explained
   - `DEMO_GUIDE.md` - How to present the app

2. **Test the API**
   - Import Postman collection
   - Try all endpoints
   - See real-time updates

3. **Explore the Code**
   - `server/` - Backend implementation
   - `client/src/` - Frontend React components
   - `server/database.js` - Urgency detection algorithm

## 🎥 Demo Video

Follow `VIDEO_SCRIPT.md` to record your 10-minute demo video.

## 💡 Pro Tips

1. **Use Multiple Windows**: See real-time updates in action
2. **Try Canned Messages**: Save time with pre-written responses
3. **Check Customer Info**: Always review before responding
4. **Filter Urgent First**: Prioritize critical issues
5. **Search is Powerful**: Find messages by content or customer ID

## ⚡ Commands Reference

```bash
npm run dev          # Start both backend and frontend
npm run server       # Start backend only
npm run client       # Start frontend only (in /client dir)
npm run verify       # Check setup requirements
npm run build        # Build frontend for production
npm run install-all  # Install all dependencies
npm run clean        # Remove dependencies and database
npm run reset-db     # Reset database and reimport CSV
```

## 🆘 Need Help?

1. Check `README.md` Troubleshooting section
2. Verify all prerequisites are met
3. Check terminal for error messages
4. Ensure CSV file is in root directory
5. Try resetting the database

## 📞 Project Structure Quick Ref

```
branch-cs-messaging/
├── server/           → Backend (Node.js + Express + Socket.io)
├── client/           → Frontend (React + Vite + Tailwind)
├── GeneralistRails_Project_MessageData.csv → Data file
├── package.json      → Backend config
└── README.md         → Full documentation
```

---

**Time to First Message Response**: < 5 minutes! ⏱️

**Happy Messaging! 🚀**


