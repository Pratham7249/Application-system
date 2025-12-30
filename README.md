# Internship Application Portal - Kishkam Robotics Lab

A full-stack internship application portal built with React, Node.js, and Express.

## Project Structure

This project follows a monorepo-style structure:

-   **/client**: React frontend (Vite + Tailwind CSS).
-   **/server**: Node.js/Express backend with local JSON persistence.

## Features

-   **Application Form**: Users can submit their internship applications (Full Name, Email, Role, Motivation).
-   **Validation**: Real-time form validation for required fields and email format.
-   **Admin Dashboard**: Admins can view submitted applications.
-   **View Toggles**: Admin dashboard supports both Table and List/Grid views.
-   **Persistence**: Data is saved to a local JSON file (`server/applications.json`), so it persists across restarts.

## Tech Stack

-   **Frontend**: React, Vite, Tailwind CSS, Axios, React Router.
-   **Backend**: Node.js, Express, CORS, Body-Parser.
-   **Database**: Local JSON file storage.

## Getting Started

### Prerequisites

-   Node.js installed on your machine.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Pratham7249/Application-system.git
    cd Application-system
    ```

2.  **Setup Backend:**
    ```bash
    cd server
    npm install
    # Start the server
    npm run dev
    ```
    The server will run on `http://localhost:5000`.

3.  **Setup Frontend:**
    Open a new terminal.
    ```bash
    cd client
    npm install
    # Start the client
    npm run dev
    ```
    The frontend will run on `http://localhost:5173`.

## Usage

1.  Open `http://localhost:5173` in your browser.
2.  Fill out the application form and submit.
3.  Navigate to `http://localhost:5173/admin` to view the Admin Dashboard.
