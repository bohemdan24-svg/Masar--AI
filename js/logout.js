import { auth } from "./firebase-config.js";

import {
    signOut
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", async () => {

        try {

            await signOut(auth);

            alert("تم تسجيل الخروج بنجاح");

            window.location.href = "login.html";

        } catch (error) {

            console.error(error);
            alert(error.message);

        }

    });

}