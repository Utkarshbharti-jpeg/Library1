# Library Dashboard

## Overview
The Library Dashboard is a web application designed for users to access library resources and manage their accounts after logging in. This project includes a login page and a main dashboard that displays various functionalities related to library management.

## Project Structure
```
library-dashboard
├── src
│   ├── index.html          # Entry point for the application
│   ├── dashboard.html      # Main dashboard page after login
│   ├── css
│   │   └── styles.css      # Styles for the dashboard and login pages
│   ├── js
│   │   ├── login.js        # Handles login functionality
│   │   └── dashboard.js     # Manages dashboard functionalities
│   └── assets
│       └── favicon.ico      # Favicon for the application
├── package.json            # Configuration file for npm
└── README.md               # Documentation for the project
```

## Features
- User authentication with email and password.
- Dashboard displaying library resources and user information.
- Responsive design for accessibility on various devices.
- Error handling and validation for login inputs.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd library-dashboard
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Open `src/index.html` in your browser to view the application.

## Usage
- Users can log in using their school email and password.
- After successful login, users will be redirected to the dashboard where they can view and manage library resources.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.