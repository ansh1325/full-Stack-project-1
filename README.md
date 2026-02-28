# Full-Stack-Project-1

A practical and lightweight full-stack application built to demonstrate the core principles of web development. This project focuses on the fundamental connection between a frontend interface and a backend server using native **Node.js** capabilities.

---

## 🚀 Features

* **Custom Node.js Backend**: Built using the native `http` module to handle server-side logic without heavy dependencies.
* **RESTful API Architecture**: Implements dedicated `/api` endpoints to manage GET and POST requests seamlessly.
* **JSON-Based Persistence**: Uses a `data.json` file as a lightweight database to store and retrieve information dynamically.
* **Responsive Frontend**: A clean user interface that communicates with the backend in real-time.
* **Foundation Focused**: Designed to master the "under-the-hood" mechanics of HTTP requests and server-side data handling.

## 🛠️ Tech Stack

* **Frontend**: HTML5, CSS3, and Vanilla JavaScript.
* **Backend**: Node.js (utilizing the native `http.createServer` method).
* **Data Storage**: JSON (via `data.json`).

## 📦 Getting Started

To run this project on your local machine:

1.  **Clone the Repository**:
    ```bash
    git clone [https://github.com/ansh1325/full-Stack-project-1.git](https://github.com/ansh1325/full-Stack-project-1.git)
    ```
2.  **Navigate to the Directory**:
    ```bash
    cd full-Stack-project-1
    ```
3.  **Start the Server**:
    ```bash
    node server.js
    ```
    *(Note: Ensure your entry file is `server.js` or replace it with your specific filename.)*
4.  **View the App**:
    Open your browser and navigate to `http://localhost:3000` (or the port specified in your code).

## 💡 How It Works

This project demonstrates the full lifecycle of a web request:
1. The **Frontend** triggers a request (like saving data) using the Fetch API.
2. The **Node.js Server** catches the request at the `/api` route.
3. The server reads/writes to **data.json** to ensure information is saved even after a refresh.
4. A response is sent back to the frontend to update the UI instantly.

---
Developed by **Ansh**. This project marks a major milestone in understanding how the modern web actually works.
