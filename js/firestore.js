import { db } from "./firebase-config.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

export async function saveUserData(uid, data) {

    try {

        await setDoc(
            doc(db, "users", uid),
            data,
            { merge: true }
        );

        console.log("✅ User data saved");

    } catch (error) {

        console.error(error);

    }

}