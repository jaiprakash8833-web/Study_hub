/* Study_Hub Phase 1: extracted original inline script 8. */


import { initializeApp }
from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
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

const navAccount = document.getElementById("study-nav-account");
const dashboardAccount = document.getElementById("study-dashboard-account");
const profileCard = document.getElementById("sh-profile-card");
const profilePhoto = document.getElementById("sh-profile-photo");
const profileName = document.getElementById("sh-profile-name");
const profileEmail = document.getElementById("sh-profile-email");
const profileTitle = document.getElementById("sh-profile-title");
const profileSubtitle = document.getElementById("sh-profile-subtitle");
const profileActions = document.getElementById("sh-profile-actions");
const personalGreeting = document.getElementById("study-personal-greeting");


const openStudentProfile = event => {
  if (event) event.preventDefault();
  popup.style.display = "block";
};

loginBtn.onclick = () => {
  popup.style.display =
  popup.style.display === "block" ? "none" : "block";
};

[navAccount, dashboardAccount].forEach(accountLink => {
  if (accountLink) accountLink.addEventListener("click", openStudentProfile);
});

closeBtn.onclick = () => {
  popup.style.display = "none";
};


// GOOGLE LOGIN

googleBtn.onclick = async () => {
  statusBox.innerText = "Opening Google Login...";

  try {
    // Keep the signed-in Google session available after returning from redirect.
    await setPersistence(auth, browserLocalPersistence);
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

    const studentName = (user.displayName || user.email?.split("@")[0] || "Student").trim();

    // Use textContent so profile names are displayed safely as plain text.
    statusBox.textContent = "Signed in as " + studentName;

    profileCard.style.display = "flex";
    profileActions.style.display = "grid";
    profileName.textContent = studentName;
    profileEmail.textContent = user.email || "";
    profileTitle.textContent = "Welcome back!";
    profileSubtitle.textContent = "Your learning space is ready.";
    if (user.photoURL) {
      profilePhoto.src = user.photoURL;
      profilePhoto.style.display = "block";
    } else {
      profilePhoto.removeAttribute("src");
      profilePhoto.style.display = "none";
    }
    if (personalGreeting) personalGreeting.textContent = "Welcome, " + studentName + "!";

    if (navAccount) {
      navAccount.textContent = "👤 " + studentName;
      navAccount.href = "#study-dashboard";
      navAccount.title = "Logged in as " + studentName;
    }

    if (dashboardAccount) {
      dashboardAccount.textContent = "👤 Welcome, " + studentName + " · My Profile";
      dashboardAccount.href = "#study-login-popup";
      dashboardAccount.title = user.email || "Student account";
    }

    googleBtn.style.display = "none";
    logoutBtn.style.display = "block";
    loginBtn.innerText = "👤 My Account";

  } else {

    statusBox.innerText = "Please login with Google.";
    profileCard.style.display = "none";
    profileActions.style.display = "none";
    profileTitle.textContent = "Your Student Profile";
    profileSubtitle.textContent = "Sign in to access your learning profile.";
    profileName.textContent = "Student";
    profileEmail.textContent = "";
    profilePhoto.removeAttribute("src");
    if (personalGreeting) personalGreeting.textContent = "Welcome to";

    if (navAccount) {
      navAccount.textContent = "👤 Login";
      navAccount.href = "#login";
      navAccount.removeAttribute("title");
    }

    if (dashboardAccount) {
      dashboardAccount.textContent = "👤 Student Profile · Login";
      dashboardAccount.href = "#login";
      dashboardAccount.removeAttribute("title");
    }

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

