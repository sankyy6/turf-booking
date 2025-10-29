# Turf Booking Website

A full-stack web application that allows users to browse, book, and review sports turfs online. The platform provides a seamless experience for players, dedicated dashboards for turf owners to manage their listings, and a powerful admin panel for complete system oversight.

## ✨ Core Features

### 👤 User / Player Side
- **Authentication**: Secure JWT-based registration, login, and logout.
- **Turf Discovery**: Search and filter turfs by location, sport type, availability, and price.
- **Detailed Views**: View turf details, including high-quality images, amenities, pricing, location on a map, and user reviews.
- **Real-time Booking**: Check an availability calendar and book slots for a specific date and time.
- **Secure Payments**: Integrated with **Razorpay** for a smooth and secure payment experience.
- **Booking Management**: Access a personal dashboard to view booking history (active, completed, canceled) and manage upcoming bookings.
- **Reviews & Ratings**: Leave feedback and star ratings after a booking is complete to help the community.
- **Profile Management**: Easily update personal information and password.

### 🏠 Turf Owner Dashboard
- **Owner Authentication**: Separate login and registration for turf owners.
- **Turf Management**: A dedicated portal to add, edit, or delete turf listings. Manage details like name, location, price, photos, and available time slots.
- **Booking Management**: View all bookings made for owned turfs, check payment statuses, and manage booking confirmations.
- **Review Monitoring**: Keep track of all reviews and ratings submitted by users for their turfs.
- **Analytics**: Get insights on total bookings, revenue generated, and most popular turfs.

### ⚙️ Admin Dashboard
- **Admin Authentication**: Secure login for the system administrator.
- **User Management**: View, deactivate, or delete users and turf owners from the platform.
- **Turf Approval**: Approve or reject new turf owner registrations and their listings to maintain quality.
- **Booking Oversight**: Full control to view and manage all bookings across the system.
- **Reporting & Analytics**: Generate reports on monthly revenue, user activity, and booking trends.

## 🛠️ Tech Stack

| Area              | Technologies Used                                |
| ----------------- | ------------------------------------------------ |
| **Frontend**      | React, Vite, React Router DOM, Axios, Tailwind CSS |
| **Backend**       | Node.js, Express.js                              |
| **Database**      | MySQL                                            |
| **ORM**           | Sequelize                                        |
- **Authentication**: JSON Web Tokens (JWT)
- **Payment Gateway**: Razorpay

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your local machine:
- Node.js (v18 or newer recommended)
- npm (Node Package Manager)
- MySQL Server

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <repository-folder>
```

### 2. Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up the database:**
    - Ensure your MySQL server is running.
    - Create a new database named `turf_booking`.
    - You can either import the SQL schema I provided earlier or let Sequelize create the tables automatically when the server starts.

4.  **Configure environment variables:**
    - Create a new file named `.env` in the `backend` directory.
    - Copy and paste the following content into it, replacing the placeholder values with your actual credentials.
      ```env
      DB_HOST=localhost
      DB_USER=root
      DB_PASS=your_mysql_password
      DB_NAME=turf_booking
      JWT_SECRET=a_strong_and_secret_key_for_jwt
      RAZORPAY_KEY_ID=your_razorpay_key_id
      RAZORPAY_KEY_SECRET=your_razorpay_key_secret
      ```

5.  **Start the backend server:**
    ```bash
    npm start
    ```
    The server will start, and by default, it will be running on `http://localhost:3000`.

### 3. Frontend Setup

1.  **Open a new terminal** and navigate to the `frontend` directory from the project's root folder:
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the frontend development server:**
    ```bash
    npm run dev
    ```
    The application will now be running and accessible at `http://localhost:5173`.

You should now have the full-stack application running locally!

## 🗃️ Database Schema

The database schema is managed by Sequelize ORM based on the models defined in the `backend/models/` directory. When the backend server starts for the first time, Sequelize will automatically sync these models and create the necessary tables in the `turf_booking` database.

The primary tables are:
- `Users`
- `Turfs`
- `Bookings`
- `Reviews`
- `Transactions`
