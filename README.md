# User Management Dashboard

A responsive User Management Dashboard built using React and Vite. This application allows users to view, add, edit, delete, search, sort, and filter user information.

## Features

* View all users
* Add new users
* Edit existing users
* Delete users
* Search users by name or email
* Sort users (A-Z / Z-A)
* Filter users by first name, last name, email, and department
* Pagination support (10, 25, 50, 100 records per page)
* Responsive user interface
* Client-side validation
* Toast notifications for success and error messages
* Data persistence using Local Storage

## Technologies Used

* React.js
* Vite
* Axios
* React Toastify
* CSS3
* JSONPlaceholder API

## API Used

```text
https://jsonplaceholder.typicode.com/users
```

## Installation and Setup

Clone the repository:

```bash
git clone <your-github-repository-url>
```

Navigate to the project folder:

```bash
cd user-management-dashboard
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## Project Structure

```text
src/
│
├── components/
│   ├── UserForm.jsx
│   ├── UserTable.jsx
│   ├── SearchBar.jsx
│   ├── FilterModal.jsx
│   ├── Pagination.jsx
│   └── Loader.jsx
│
├── pages/
│   └── Dashboard.jsx
│
├── services/
│   └── userService.js
│
├── App.jsx
├── main.jsx
└── App.css
```

## Assumptions

* JSONPlaceholder is a mock API and does not persist changes.
* User modifications are stored in Local Storage to maintain state after page refresh.

## Challenges Faced

* Managing search, filter, sort, and pagination simultaneously.
* Maintaining application state across refreshes.
* Implementing reusable and modular React components.

## Future Improvements

* Authentication and Authorization
* Dark Mode support
* Export users to CSV/PDF
* Advanced filtering options
* Backend integration with persistent database

## Author

Deepthi Kottala
