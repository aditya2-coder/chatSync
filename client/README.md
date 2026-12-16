# CodeSync — Real-Time Collaborative Code Editor

CodeSync is a full-stack, real-time collaborative code editor built with **React**, **Node.js**, **Express**, and **Socket.IO**. Multiple developers can join a shared room using a unique Room ID, write code simultaneously with live synchronization, and receive instant join/leave notifications.

## Features

- **Real-Time Code Synchronization:** Instant bi-directional code mirroring powered by WebSockets (`Socket.IO`) and `CodeMirror`.
- **Late-Join State Sync:** Newly joining members automatically receive the room's current code upon entry.
- **Unique Room Generation:** Generate shareable UUID-based rooms or join existing rooms via Room ID.
- **Live Presence & Notifications:** Real-time sidebar displaying active room members with avatars and toast alerts when users join or leave.
- **Developer-Friendly Editor:** Syntax highlighting (`JavaScript` / `JSON`), line numbers, auto-closing brackets/tags, and the `Dracula` theme.

## Tech Stack

- **Frontend:** React, React Router, CodeMirror 5, Bootstrap 5, Socket.IO Client, React Hot Toast, React Avatar, UUID
- **Backend:** Node.js, Express, Socket.IO

## Project Structure

```text
CodeSync/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── component/      # Editor, EditorPage, Home, Client components
│       ├── Actions.js      # Socket event constants
│       └── socket.js       # Socket.IO client configuration
├── server/                 # Node.js + Express + Socket.IO backend
│   └── index.js            # Room management & real-time event handlers
├── screenshots/            # Application screenshots
├── .gitignore
└── README.md