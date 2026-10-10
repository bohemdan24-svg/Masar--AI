import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


onAuthStateChanged(auth, (user) => {

    if (!user) return;


    // ==========================================
    // USER ELEMENTS
    // ==========================================

    const userName =
        document.getElementById("userName");

    const userEmail =
        document.getElementById("userEmail");

    const profileUserLevel =
        document.getElementById("profileUserLevel");

    const profileProgress =
        document.getElementById("profileProgress");

    const profileXP =
        document.getElementById("profileXP");


    // ==========================================
    // USER NAME
    // ==========================================

    if (userName) {

        userName.textContent =
            user.displayName ||
            "مستخدم Masar AI";

    }


    // ==========================================
    // USER EMAIL
    // ==========================================

    if (userEmail) {

        userEmail.textContent =
            user.email ||
            "البريد الإلكتروني غير متوفر";

    }


    // ==========================================
    // PROFILE LEVEL
    // ==========================================

    if (profileUserLevel) {

        const dashboardLevel =
            document.getElementById("userLevel");

        profileUserLevel.textContent =
            dashboardLevel?.textContent ||
            "Explorer";

    }


    // ==========================================
    // PROFILE PROGRESS
    // ==========================================

    if (profileProgress) {

        const dashboardProgress =
            document.getElementById("progressPercent");

        profileProgress.textContent =
            dashboardProgress?.textContent ||
            "0%";

    }


    // ==========================================
    // PROFILE XP
    // ==========================================

    if (profileXP) {

        const dashboardXP =
            document.getElementById("xpPoints");

        profileXP.textContent =
            dashboardXP?.textContent ||
            "0 XP";

    }


    console.log(
        "👤 User Profile Updated:",
        {
            name: user.displayName,
            email: user.email
        }
    );

});