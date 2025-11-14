# Quick Setup Instructions

## Prerequisites Check

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/ (LTS version recommended)
   - Verify installation:
   ```bash
   node --version
   npm --version
   ```

## Installation (3 Simple Steps)

### Step 1: Install Dependencies
```bash
npm run install-all
```
This installs both backend and frontend dependencies.

### Step 2: Verify CSV File
Make sure `GeneralistRails_Project_MessageData.csv` is in the root folder (same level as package.json).

### Step 3: Start the Application
```bash
npm run dev
```

## Access the Application

Once started, open your browser:

- **Agent Portal**: http://localhost:3000
- **Customer Portal**: Click "Customer Portal →" on the login page

## First Time Use

1. On the login page, enter any name (e.g., "John Doe")
2. Click "Start Session"
3. You'll see all messages from the CSV file imported and categorized
4. Urgent messages are automatically flagged with red badges

## Testing Real-Time Features

### Option 1: Using Customer Portal
1. Open http://localhost:3000 in one browser window (Agent Portal)
2. Login as an agent
3. Open another browser window in incognito/private mode
4. Click "Customer Portal →"
5. Submit a new message
6. Watch it appear instantly in the Agent Portal!

### Option 2: Using API (Postman or curl)
```bash
curl -X POST http://localhost:5000/api/messages/new \
  -H "Content-Type: application/json" \
  -d '{"user_id": "12345", "message_body": "I need urgent help with my loan!"}'
```

## Testing Multi-Agent Support

1. Open http://localhost:3000 in Chrome
2. Login as "Agent 1"
3. Open http://localhost:3000 in Firefox (or incognito)
4. Login as "Agent 2"
5. Have one agent respond to a message
6. Watch the other agent see the update in real-time!

## Common Issues

### "Port already in use" error
Close any other applications using port 5000 or 3000, or see troubleshooting in README.md

### CSV not importing
Ensure the CSV file name is exactly: `GeneralistRails_Project_MessageData.csv`

### Database issues
Delete `messages.db` file and restart the server

## Running Individual Parts

If you need to run backend and frontend separately:

**Backend only:**
```bash
npm run server
```

**Frontend only (in another terminal):**
```bash
npm run client
```

## Stop the Application

Press `Ctrl+C` in the terminal where the application is running.

## Next Steps

- See README.md for complete documentation
- Import `Branch_CS_API.postman_collection.json` into Postman for API testing
- Try all features: search, filters, canned messages, urgency detection

---

**Need Help?** Check the full README.md or the Troubleshooting section.


