
# 🚀 Realtime Offline Chat App

A React Native chat application built with an **offline-first architecture** using SQLite for local storage and WebSockets for real-time communication.

---

## 📱 Features

* 💬 Real-time messaging using WebSockets (Socket.IO)
* 📡 Offline-first support (messages stored locally)
* 🔄 Auto-sync messages when internet reconnects
* 🗂️ SQLite database for persistent storage
* 👥 Add and manage friends (users list)
* ⚡ Instant UI updates (no delay)
* 🌐 Network status detection

---

## 🛠️ Tech Stack

* React Native (Expo)
* SQLite (expo-sqlite)
* WebSockets (Socket.IO)
* JavaScript (ES6+)

---

## 🧠 Architecture

```
User Action
   ↓
Save message in SQLite (offline support)
   ↓
Update UI instantly
   ↓
If online → send via WebSocket
If offline → mark as pending
   ↓
Reconnect → sync pending messages
```

---

## 📁 Folder Structure

```
src/
 ├── db/
 │   ├── db.js
 │   ├── tables.js
 │   ├── queries.js
 │
 ├── screens/
 │   ├── UsersScreen.js
 │   ├── ChatScreen.js
 │
 ├── socket/
 │   ├── socket.js
 │
 ├── utils/
 │   ├── network.js
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Install Expo dependencies

```bash
npx expo install expo-sqlite
npx expo install @react-native-community/netinfo
npm install socket.io-client
```

---

### 4. Start the app

```bash
npx expo start
```

👉 Scan QR using Expo Go app

---

## 🖥️ Backend Setup (WebSocket Server)

Install dependencies:

```bash
npm install express socket.io cors
```

### server.js

```javascript
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

let users = {};

io.on("connection", (socket) => {
  socket.on("login", (email) => {
    users[email] = socket.id;
    socket.email = email;
  });

  socket.on("send_message", ({ receiver, ...rest }) => {
    const receiverSocket = users[receiver];
    if (receiverSocket) {
      io.to(receiverSocket).emit("receive_message", rest);
    }
  });

  socket.on("disconnect", () => {
    delete users[socket.email];
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

---

## 📌 Important Notes

* Make sure your mobile and server are on the same WiFi
* Replace `YOUR_IP` in socket connection with your system IP
* SQLite works only on mobile (not supported on web)

---

## 💬 Interview Explanation

> Built an offline-first chat application using React Native, where messages are stored locally using SQLite and synchronized with a WebSocket server for real-time communication.

---

## 🚀 Future Improvements

* ✔✔ Message delivery & seen status
* 🟢 Online/offline indicators
* ⌨️ Typing indicator
* 💾 Cloud sync (Firebase / backend DB)
* 🎨 Improved chat UI

---

## 👩‍💻 Author

**Himani Pant**
Frontend Developer (React Native | React.js)

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
