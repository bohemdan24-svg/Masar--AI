import { auth } from "./firebase-config.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {

    loginBtn.addEventListener("click", async () => {

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {

            alert("من فضلك أدخل البريد الإلكتروني وكلمة المرور");
            return;

        }

        try {

            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            const user = userCredential.user;

            // حفظ UID لاستخدامه داخل المنصة
            sessionStorage.setItem("uid", user.uid);

            alert("🎉 تم تسجيل الدخول بنجاح");

            console.log("Logged User:", user);

window.location.href = "dashboard(2).html";
        } catch (error) {

            console.error(error);

            switch (error.code) {

                case "auth/user-not-found":
                    alert("لا يوجد حساب بهذا البريد الإلكتروني.");
                    break;

                case "auth/wrong-password":
                case "auth/invalid-credential":
                    alert("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
                    break;

                case "auth/invalid-email":
                    alert("البريد الإلكتروني غير صحيح.");
                    break;

                default:
                    alert(error.message);

            }

        }

    });

}