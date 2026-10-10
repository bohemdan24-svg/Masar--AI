import { auth } from "./firebase-config.js";
import { saveUserData } from "./firestore.js";

import {
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

console.log("Firebase Auth Loaded ✅");

const registerBtn = document.getElementById("registerBtn");

if (registerBtn) {

    registerBtn.addEventListener("click", async () => {

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!name || !email || !password) {

            alert("من فضلك املأ جميع الحقول");
            return;

        }

        try {

            // إنشاء الحساب
            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            const user = userCredential.user;

            // تحديث اسم المستخدم
            await updateProfile(user, {
                displayName: name
            });

            // حفظ البيانات داخل Firestore
            await saveUserData(user.uid, {

                name: name,
                email: email,
                career: "",
                progress: 0,
                completed: [],
                xp: 0,
                achievements: 0,
                createdAt: new Date().toISOString()

            });

            alert("🎉 تم إنشاء الحساب بنجاح");

            console.log(user);

            window.location.href = "login.html";

        } catch (error) {

            console.error(error);

            switch (error.code) {

                case "auth/email-already-in-use":
                    alert("هذا البريد الإلكتروني مستخدم بالفعل.");
                    break;

                case "auth/weak-password":
                    alert("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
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