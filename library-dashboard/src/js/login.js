// This file handles the login functionality for the library dashboard.
// It includes user authentication, form validation, and error handling.

const firebaseConfig = {
  apiKey: "AIzaSyAcGIK6JcaZkqFUxXBKITTIfFgucFU9P0A",
  authDomain: "cvvvlibrary.firebaseapp.com",
  projectId: "cvvvlibrary",
  storageBucket: "cvvvlibrary.firebasestorage.app",
  messagingSenderId: "928003161803",
  appId: "1:928003161803:web:37228ee602ac889c5f254e",
  measurementId: "G-3CC3DZQKFF"
};

firebase.initializeApp(firebaseConfig);

const loginForm = document.getElementById('loginForm');
const errorDiv = document.getElementById('error');
const successDiv = document.getElementById('success');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorDiv.textContent = '';
  successDiv.textContent = '';

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  // Domain check
  if (!email.endsWith('@chinmayavvdelhi.ac.in')) {
    errorDiv.textContent = 'Please use your school email (@chinmayavvdelhi.ac.in).';
    return;
  }

  try {
    await firebase.auth().signInWithEmailAndPassword(email, password);
    successDiv.textContent = 'Login successful! Redirecting...';
    setTimeout(() => {
      window.location.href = 'dashboard.html'; // Redirect to the dashboard page
    }, 1200);
  } catch (err) {
    errorDiv.textContent = err.message;
  }
});