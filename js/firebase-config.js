// Firebase App
import { initializeApp } 
from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";


// Firebase Authentication
import { getAuth } 
from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


// Firebase Firestore
import { getFirestore } 
from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

import {
    initializeAppCheck,
    ReCaptchaEnterpriseProvider
}
from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app-check.js";

self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
// Firebase Configuration

const firebaseConfig = {

  apiKey: "AIzaSyBbQQA11DIn80OdSsAiBrb8MPL7CFVBOGs",

  authDomain: "masar-ai-bb1a5.firebaseapp.com",

  projectId: "masar-ai-bb1a5",

  storageBucket: "masar-ai-bb1a5.firebasestorage.app",

  messagingSenderId: "1004734285742",

  appId: "1:1004734285742:web:e30d5d969e43517d982a3f",

  measurementId: "G-MJ62N63HPE"

};



// Initialize Firebase

const app = initializeApp(firebaseConfig);

const appCheck =
    initializeAppCheck(app, {

        provider:
            new ReCaptchaEnterpriseProvider(
                "SITE_KEY_HERE"
            ),

        isTokenAutoRefreshEnabled: true

    });

// Auth

const auth = getAuth(app);


// Database

const db = getFirestore(app);



// Export

export { app, auth, db };