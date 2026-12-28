/* Study_Hub Phase 1: extracted original inline script 8. */


import { initializeApp }
from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  signOut
}
from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyCKZCoaHQETVElo4-gV5HX9WmVRcopCLCE",
  authDomain: "study-hub-fd71c.firebaseapp.com",
  projectId: "study-hub-fd71c",
  storageBucket: "study-hub-fd71c.firebasestorage.app",
  messagingSenderId: "312331256354",
  appId: "1:312331256354:web:e0c625c9f71b87de20007b",
  measurementId: "G-01FN6QXGJ4"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

provider.setCustomParameters({
  prompt: "select_account"
});

const loginBtn =
document.getElementById("study-login-fab");

const popup =
document.getElementById("study-login-popup");

const closeBtn =
document.getElementById("study-login-close");

const googleBtn =
document.getElementById("study-google-login");

const logoutBtn =
document.getElementById("study-google-logout");

const statusBox =
document.getElementById("study-login-status");


loginBtn.onclick = () => {
  popup.style.display =
  popup.style.display === "block" ? "none" : "block";
};

closeBtn.onclick = () => {
  popup.style.display = "none";
};


// GOOGLE LOGIN

googleBtn.onclick = async () => {
  statusBox.innerText = "Opening Google Login...";

  try {
    await signInWithRedirect(auth, provider);
  } catch (error) {
    statusBox.innerText = "Login error: " + error.message;
  }
};


// REDIRECT RESULT

getRedirectResult(auth).catch(error => {
  statusBox.innerText = "Login error: " + error.message;
});


// LOGIN STATUS

onAuthStateChanged(auth, user => {

  if (user) {

    statusBox.innerHTML =
      "Welcome, <b>" +
      (user.displayName || "Student") +
      "</b><br>" +
      (user.email || "");

    googleBtn.style.display = "none";
    logoutBtn.style.display = "block";
    loginBtn.innerText = "👤 My Account";

  } else {

    statusBox.innerText = "Please login with Google.";

    googleBtn.style.display = "block";
    logoutBtn.style.display = "none";
    loginBtn.innerText = "👤 Login";

  }

});


// LOGOUT

logoutBtn.onclick = async () => {

  try {
    await signOut(auth);
    statusBox.innerText = "You have logged out.";

  } catch (error) {
    statusBox.innerText = error.message;
  }

};

