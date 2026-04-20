import dbPromise from "./db";

//  Add user
export const addUser = async (email) => {
  const db = await dbPromise;

  await db.runAsync(
    "INSERT INTO users (email) VALUES (?)",
    [email]
  );
};

//  Get users
export const getUsers = async () => {
  const db = await dbPromise;

  const result = await db.getAllAsync("SELECT * FROM users");
  return result;
};

//  Save message
export const saveMessage = async (msg) => {
  const db = await dbPromise;

  await db.runAsync(
    `INSERT INTO messages (text, sender, receiver, status, timestamp)
     VALUES (?, ?, ?, ?, ?)`,
    [msg.text, msg.sender, msg.receiver, msg.status, msg.timestamp]
  );
};

//  Get messages
export const getMessages = async (myEmail, friendEmail) => {
  const db = await dbPromise;

  const result = await db.getAllAsync(
    `SELECT * FROM messages 
     WHERE (sender = ? AND receiver = ?) 
     OR (sender = ? AND receiver = ?)
     ORDER BY timestamp ASC`,
    [myEmail, friendEmail, friendEmail, myEmail]
  );

  return result;
};