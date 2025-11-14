import Database from 'better-sqlite3';
import fs from 'fs';
import csv from 'csv-parser';
import { v4 as uuidv4 } from 'uuid';

const db = new Database('messages.db');

// Urgency keywords for detection
const URGENCY_KEYWORDS = [
  'urgent', 'emergency', 'immediately', 'asap', 'critical',
  'loan approval', 'disbursement', 'disburse', 'approve', 'approval',
  'rejected', 'rejection', 'denied', 'deny',
  'crb', 'credit bureau', 'credit report',
  'can\'t login', 'cannot access', 'locked out',
  'payment', 'pay', 'late', 'overdue',
  'need', 'help', 'problem', 'issue',
  'when will', 'how long'
];

export function initDatabase() {
  // Create messages table
  db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      timestamp TEXT NOT NULL,
      message_body TEXT NOT NULL,
      is_urgent INTEGER DEFAULT 0,
      urgency_keywords TEXT,
      status TEXT DEFAULT 'pending',
      response TEXT,
      responded_by TEXT,
      responded_at TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create index for faster queries
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_user_id ON messages(user_id);
    CREATE INDEX IF NOT EXISTS idx_status ON messages(status);
    CREATE INDEX IF NOT EXISTS idx_urgent ON messages(is_urgent);
    CREATE INDEX IF NOT EXISTS idx_timestamp ON messages(timestamp DESC);
  `);

  console.log('Database initialized');
}

export function detectUrgency(messageBody) {
  const messageLower = messageBody.toLowerCase();
  const foundKeywords = [];

  for (const keyword of URGENCY_KEYWORDS) {
    if (messageLower.includes(keyword.toLowerCase())) {
      foundKeywords.push(keyword);
    }
  }

  return {
    isUrgent: foundKeywords.length > 0,
    keywords: foundKeywords.join(', ')
  };
}

export async function importCSV(filePath) {
  return new Promise((resolve, reject) => {
    // Check if data already exists
    const count = db.prepare('SELECT COUNT(*) as count FROM messages').get();
    if (count.count > 0) {
      console.log('Database already contains data. Skipping import.');
      return resolve();
    }

    const messages = [];
    
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        const urgency = detectUrgency(row['Message Body']);
        messages.push({
          id: uuidv4(),
          user_id: parseInt(row['User ID']),
          timestamp: row['Timestamp (UTC)'],
          message_body: row['Message Body'],
          is_urgent: urgency.isUrgent ? 1 : 0,
          urgency_keywords: urgency.keywords || null,
          status: 'pending'
        });
      })
      .on('end', () => {
        // Insert all messages
        const insert = db.prepare(`
          INSERT INTO messages (id, user_id, timestamp, message_body, is_urgent, urgency_keywords, status)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);

        const insertMany = db.transaction((messages) => {
          for (const msg of messages) {
            insert.run(
              msg.id,
              msg.user_id,
              msg.timestamp,
              msg.message_body,
              msg.is_urgent,
              msg.urgency_keywords,
              msg.status
            );
          }
        });

        insertMany(messages);
        console.log(`Imported ${messages.length} messages from CSV`);
        resolve();
      })
      .on('error', reject);
  });
}

export function getAllMessages() {
  return db.prepare(`
    SELECT * FROM messages 
    ORDER BY is_urgent DESC, timestamp DESC
  `).all();
}

export function getMessageById(id) {
  return db.prepare('SELECT * FROM messages WHERE id = ?').get(id);
}

export function updateMessageStatus(id, status) {
  const stmt = db.prepare('UPDATE messages SET status = ? WHERE id = ?');
  stmt.run(status, id);
  return getMessageById(id);
}

export function addResponse(id, response, agentName) {
  const stmt = db.prepare(`
    UPDATE messages 
    SET response = ?, responded_by = ?, responded_at = ?, status = 'responded'
    WHERE id = ?
  `);
  stmt.run(response, agentName, new Date().toISOString(), id);
  return getMessageById(id);
}

export function createMessage(userId, messageBody) {
  const urgency = detectUrgency(messageBody);
  const id = uuidv4();
  
  const stmt = db.prepare(`
    INSERT INTO messages (id, user_id, timestamp, message_body, is_urgent, urgency_keywords, status)
    VALUES (?, ?, ?, ?, ?, ?, 'pending')
  `);
  
  stmt.run(
    id,
    userId,
    new Date().toISOString(),
    messageBody,
    urgency.isUrgent ? 1 : 0,
    urgency.keywords || null
  );
  
  return getMessageById(id);
}

export function getCustomerInfo(userId) {
  const messages = db.prepare('SELECT * FROM messages WHERE user_id = ?').all(userId);
  
  if (messages.length === 0) {
    return null;
  }

  const urgentCount = messages.filter(m => m.is_urgent).length;
  const respondedCount = messages.filter(m => m.status === 'responded').length;
  const timestamps = messages.map(m => new Date(m.timestamp));
  
  return {
    user_id: userId,
    message_count: messages.length,
    urgent_count: urgentCount,
    first_message: Math.min(...timestamps).toISOString(),
    last_message: Math.max(...timestamps).toISOString(),
    response_rate: Math.round((respondedCount / messages.length) * 100)
  };
}

export default db;


