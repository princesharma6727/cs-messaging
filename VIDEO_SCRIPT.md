# Video Demo Script (Under 10 Minutes)

## 🎥 Recording Setup
- **Screen Recording Software**: OBS Studio, Loom, or built-in screen recorder
- **Browser**: Chrome (for best compatibility)
- **Terminal**: Visible for showing commands
- **Preparation**: Have application already running before recording

---

## 📝 Script (9-10 Minutes Total)

### INTRO (30 seconds)
**[Show project folder in file explorer]**

"Hello! I'm excited to present my solution for the Branch CS Messaging Web Application. This is a complete, production-ready messaging platform designed to help Branch handle high volumes of customer inquiries while automatically flagging urgent issues. Let me walk you through the application and then give you a brief code overview."

---

### PART 1: APPLICATION DEMO (6 minutes)

#### Setup & Launch (30 seconds)
**[Show terminal]**

"First, let me show you how easy it is to set up. The project includes comprehensive setup instructions, but it's really just three steps."

**[Type in terminal]**
```bash
npm run install-all  # [Show this briefly]
npm run dev          # [Execute this]
```

"This command starts both the backend Express server and the React frontend simultaneously. You can see both servers are now running - backend on port 5000, frontend on port 3000."

#### Agent Portal Login (20 seconds)
**[Open http://localhost:3000]**

"Here's the agent portal. I've designed it with a modern, professional UI using React and Tailwind CSS. Agents simply enter their name to start - no complex authentication needed for the demo, but this supports multiple concurrent agents."

**[Login as "Demo Agent"]**

#### Dashboard Overview (45 seconds)
**[Show dashboard]**

"Once logged in, agents see a comprehensive dashboard. At the top, we have real-time statistics: 100 total messages from the CSV file, 70+ urgent messages automatically detected, and counts for pending and responded messages.

The left sidebar shows all messages, automatically sorted with urgent ones at the top. Notice the red badges and alert icons - these are flagged by my urgency detection algorithm that scans for keywords like 'loan approval', 'disbursement', 'rejected', 'payment issues', and more."

#### Search & Filter (40 seconds)
**[Demonstrate search]**

"Let me demonstrate the search functionality. If I search for 'loan'..."

**[Type "loan" in search bar]**

"...it instantly filters to show only loan-related messages. I can also search by customer ID."

**[Type "208"]**

"Here are all messages from Customer 208. The filtering is real-time and very responsive."

**[Clear search]**

**[Show filters]**

"Agents can also filter by urgency or message status using these controls. This helps them prioritize their workload effectively."

#### Customer Information (40 seconds)
**[Click on a message]**

"When an agent clicks on a message, they see detailed customer information. This card shows the customer's total message count, how many were urgent, their first and last contact dates, and response rate.

This contextual information is crucial - it helps agents understand if this is a first-time customer needing extra care, or a regular customer with an unusual issue.

Below, we see the full message body, and any urgency keywords that were detected are highlighted in red badges. This transparency helps agents understand why a message was flagged."

#### Responding to Messages (60 seconds)
**[Show canned messages]**

"To help agents respond quickly, I've implemented a canned messages feature. Clicking this button shows pre-written responses organized into categories: Loan Approval, Payment & Repayment, Account Issues, and General Support."

**[Click a canned message]**

"With one click, the response is populated, but agents can still customize it before sending. This balances efficiency with personalization."

**[Modify the response slightly]**

"Agents can also change the message status to 'In Progress' while they're working on it."

**[Change status]**

**[Send response]**

"When I click Send, the response is saved, the message status automatically updates to 'Responded', and the statistics update in real-time."

#### Real-Time Features (90 seconds)
**[Open second browser window]**

"Now let me demonstrate the real-time capabilities. I'm opening a second browser window and logging in as a different agent."

**[Login as "Agent 2" in second window]**

"Both agents are now viewing the same dashboard. Watch what happens when Agent 1 responds to a message..."

**[Arrange windows side-by-side if possible, respond to a message with Agent 1]**

"Agent 2's dashboard updates instantly! No page refresh needed. This is powered by Socket.io WebSockets."

**[Switch to Customer Portal]**

"Now let me show the customer experience. Clicking this button takes us to the customer portal."

**[Fill in form]**
- Customer ID: 99999
- Message: "I urgently need my loan disbursed! When will my loan be approved?"

**[Click Send]**

"When I submit this message, watch both agent dashboards..."

**[Show agent portals]**

"The message appears instantly in both sessions! And notice - it's automatically flagged as urgent with the relevant keywords detected. The urgency detection happens server-side, so it's consistent and reliable."

#### API Demo (30 seconds)
**[Show Postman or terminal with curl]**

"The application also includes a complete REST API. Here's the Postman collection with all endpoints documented."

**[Show collection briefly]**

"I can create a new message programmatically..."

**[Execute POST request or show it]**
```json
{
  "user_id": "88888",
  "message_body": "My payment is late and I need help immediately!"
}
```

**[Show it appears in agent portal]**

"And it appears instantly in the agent portal, properly categorized. This API allows easy integration with mobile apps or other systems."

---

### PART 2: CODE WALKTHROUGH (2.5 minutes)

#### Project Structure (30 seconds)
**[Show file explorer with project structure]**

"Let me give you a quick code overview. The project is organized into a backend server using Node.js and Express, and a React frontend client.

The backend includes:
- Database layer with SQLite and intelligent urgency detection
- RESTful API routes for messages and customers
- Socket.io integration for real-time updates

The frontend includes:
- Modular React components
- Real-time Socket.io client
- Beautiful Tailwind CSS styling"

#### Backend Code (45 seconds)
**[Open server/database.js]**

"Here's the heart of the urgency detection. I've defined 30+ urgency keywords covering common issues like loan approvals, disbursements, rejections, payment problems, and access issues.

When a message comes in, the detectUrgency function scans the message body and flags it if any keywords match. This is transparent - we store which keywords were found."

**[Open server/routes/messages.js]**

"The API routes are clean and RESTful. Each endpoint handles a specific action, and importantly, broadcasts updates via Socket.io so all connected agents get real-time updates."

#### Frontend Code (30 seconds)
**[Open client/src/components/Dashboard.jsx]**

"On the frontend, the Dashboard component manages the application state and Socket.io connection. When a new message arrives or an update occurs, it automatically updates the UI for all connected agents.

The component structure is modular and maintainable - each feature is its own component."

#### Database Schema (20 seconds)
**[Open server/database.js and scroll to schema]**

"The database schema is optimized with indexes on frequently queried fields like user_id, status, urgency, and timestamp. This ensures fast performance even with thousands of messages."

#### Documentation (25 seconds)
**[Show README.md]**

"I've included comprehensive documentation: a detailed README with full setup instructions, API documentation, troubleshooting guide, and architecture overview. There's also a Postman collection for API testing, and Docker configuration for easy deployment."

---

### CLOSING (30 seconds)
**[Show dashboard again]**

"To summarize, this application fulfills all the core requirements:

✅ Multi-agent messaging platform
✅ Real-time updates with Socket.io
✅ Intelligent urgency detection
✅ Customer information dashboard
✅ Search and filtering
✅ Canned messages for efficiency
✅ Customer portal and REST API
✅ Complete documentation

The application is production-ready, scalable, and provides an excellent user experience for both agents and customers. The code is clean, modular, and well-documented. Thank you for this opportunity, and I look forward to discussing the implementation!"

**[End recording]**

---

## 🎬 Post-Recording Checklist

- [ ] Video is under 10 minutes
- [ ] Audio is clear
- [ ] All features demonstrated
- [ ] Code walkthrough included
- [ ] Professional and concise
- [ ] Shows real-time features clearly
- [ ] Demonstrates urgency detection
- [ ] Shows multi-agent support

## 💡 Recording Tips

1. **Practice First**: Do a dry run to stay under 10 minutes
2. **Speak Clearly**: Moderate pace, clear pronunciation
3. **Show Don't Tell**: Let the features speak for themselves
4. **Be Enthusiastic**: Show genuine interest in the solution
5. **Handle Glitches Gracefully**: If something goes wrong, refresh and continue
6. **Highlight Unique Features**: Emphasize the urgency detection and real-time capabilities

## 📊 Time Breakdown

- Intro: 0:30
- Application Demo: 6:00
  - Setup: 0:30
  - Login: 0:20
  - Dashboard: 0:45
  - Search/Filter: 0:40
  - Customer Info: 0:40
  - Responding: 1:00
  - Real-time: 1:30
  - API: 0:30
- Code Walkthrough: 2:30
- Closing: 0:30

**Total: ~9:30 minutes**

---

Good luck with your recording! 🎥


