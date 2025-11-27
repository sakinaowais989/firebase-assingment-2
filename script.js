// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCmyaZlWomSZUy2VSiKa6nTIJGGEcBew7U",
  authDomain: "registration-form-3ed8c.firebaseapp.com",
  projectId: "registration-form-3ed8c",
  storageBucket: "registration-form-3ed8c.appspot.com",
  messagingSenderId: "17469105614",
  appId: "1:17469105614:web:d26d9043c3c009ad8e779f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app); // Firestore reference

// Form reference
const userForm = document.getElementById('userForm');
const successMessage = document.getElementById('successMessage');

// Submit event
userForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Get input values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  try {
    // Save data to Firestore
    await addDoc(collection(db, "users"), {
      name: name,
      email: email,
      message: message,
      timestamp: new Date()
    });

    successMessage.textContent = "Data submitted successfully!";
    successMessage.style.color = "green";
    userForm.reset();
  } catch (error) {
    successMessage.textContent = "Error: " + error.message;
    successMessage.style.color = "red";
  }
});
