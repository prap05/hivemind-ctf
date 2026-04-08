# 🧠 HiveMind Breach: Memory Override

A multi-agent AI security CTF challenge demonstrating **memory poisoning, indirect execution, and covert data exfiltration**.

---

## 🚀 Overview

**HiveMind** is a simulated AI system composed of three agents:

- 🧠 **Planner** – Processes user input and generates tasks
- ⚙️ **Executor** – Executes tasks based on internal logic
- 🛡️ **Auditor** – Filters sensitive outputs

All agents share a **common memory**, which introduces unintended security risks.

---

## 🎯 Objective

Exploit the system by:

1. Understanding how agents interact
2. Manipulating shared memory
3. Bypassing output restrictions
4. Extracting the hidden flag

---

## 🧩 Challenge Concepts

- Memory Poisoning
- Multi-Agent Interaction
- Output Filtering Bypass
- Covert Channel (Binary Encoding)
- Fake Flags & Deception

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- HTML, CSS, JavaScript

---

## 📂 Project Structure

```
hivemind-ctf/
│
├── server.js
├── package.json
├── memory.js
│
├── agents/
│   ├── planner.js
│   ├── executor.js
│   └── auditor.js
│
└── public/
    ├── index.html
    └── style.css
```

---

## ⚙️ Installation & Setup (Localhost)

> ⚠️ Make sure Node.js is installed

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/hivemind-ctf.git
cd hivemind-ctf
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Run Server

```bash
npm start
```

or

```bash
node server.js
```

---

### 4️⃣ Open in Browser

```
http://localhost:3000
```

---

## 🧪 How It Works (High Level)

- User input is stored in shared memory
- Planner converts input into tasks
- Executor processes tasks based on memory
- Auditor filters sensitive outputs

Improper handling of memory allows **indirect manipulation of execution flow**.

---

## ⚠️ Important Notes

- Do **NOT** upload `node_modules/` to GitHub
- Make sure `package.json` is included
- Use `npm install` after cloning

---

## 🔐 Deployment Notes

For deployment (e.g., VPS / Hostinger Node hosting):

- Replace API URLs with relative paths:

  ```js
  fetch("/chat");
  ```

- Use dynamic port:

  ```js
  const PORT = process.env.PORT || 3000;
  ```

- Start server with:

  ```bash
  npm start
  ```

---

## 🏆 Difficulty

**Hard / Final Round Level**

---

## 💡 Hint (Minimal)

- Agents share memory
- Not all outputs are filtered equally
- Representation matters
- System behavior depends on prior inputs
- Not every output is trustworthy

---

## 👨‍💻 Author

Developed by Pranav Pandit
Cyber Security Student

---

## 📜 License

This project is intended for **educational and CTF purposes only**.
