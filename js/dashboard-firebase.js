/* ==========================================
   MASAR AI V6
   DASHBOARD FIREBASE ENGINE
   STABLE VERSION
========================================== */

import { auth, db }
from "./firebase-config.js";

import {
    onAuthStateChanged
}
from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc
}
from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";


/* ==========================================
   STATE
========================================== */

let currentUser = null;

let userData = null;


/* ==========================================
   AUTH READY
========================================== */

const authReady =
    new Promise((resolve) => {

        onAuthStateChanged(
            auth,
            (user) => {

                currentUser = user;

                resolve(user);

            }
        );

    });


/* ==========================================
   LOAD FIRESTORE PROFILE
========================================== */

onAuthStateChanged(
    auth,
    async (user) => {

        if (!user) {

            console.warn(
                "⚠️ No authenticated user."
            );

            return;

        }


        currentUser = user;


        try {

            const userRef =
                doc(
                    db,
                    "users",
                    user.uid
                );


            const snap =
                await getDoc(userRef);


            if (!snap.exists()) {

                console.warn(
                    "⚠️ Firestore profile not found."
                );

                return;

            }


            userData =
                snap.data();


            document.dispatchEvent(

                new CustomEvent(
                    "masarUserLoaded",
                    {
                        detail: userData
                    }
                )

            );


            console.log(
                "✅ Firestore Profile Loaded",
                userData
            );

        }

        catch (error) {

            console.error(
                "❌ Firestore Profile Error:",
                error
            );

        }

    }
);


/* ==========================================
   PREPARE ACHIEVEMENTS
========================================== */

function prepareAchievements(
    achievements
) {

    if (!Array.isArray(achievements)) {

        return [];

    }


    return achievements.map(
        (achievement) => {

            return {

                id:
                    achievement.id || "",

                title:
                    achievement.title || "",

                description:
                    achievement.description || ""

            };

        }
    );

}


/* ==========================================
   PREPARE BADGES
========================================== */

function prepareBadges(
    badges
) {

    if (!Array.isArray(badges)) {

        return [];

    }


    return badges.map(
        (badge) => {

            return {

                id:
                    badge.id || "",

                icon:
                    badge.icon || "",

                title:
                    badge.title || ""

            };

        }
    );

}


/* ==========================================
   SAVE USER PROGRESS
========================================== */

export async function saveUserProgress(
    data
) {

    /*
        Wait for Firebase Authentication
    */

    const user =
        currentUser ||
        await authReady;


    if (!user) {

        console.warn(
            "⚠️ Cannot save progress: no logged in user."
        );

        return false;

    }


    try {

        /* ==========================
              CLEAN DATA
        ========================== */

const cleanData = {

    ...data,

    achievements:
        prepareAchievements(
            data.achievements
        ),

    badges:
        prepareBadges(
            data.badges
        )

};
        /* ==========================
              FIRESTORE
        ========================== */

        const userRef =
            doc(
                db,
                "users",
                user.uid
            );


        await setDoc(
            userRef,
            cleanData,
            {
                merge: true
            }
        );


        /* ==========================
              UPDATE LOCAL STATE
        ========================== */

        userData = {

            ...(userData || {}),

            ...cleanData

        };


        console.log(
            "☁️ Progress Saved Successfully"
        );


        return true;

    }

    catch (error) {

        console.error(
            "❌ Progress Save Error:",
            error
        );


        return false;

    }

}


/* ==========================================
   LOAD USER PROGRESS
========================================== */

export async function loadUserProgress() {

    const user =
        currentUser ||
        await authReady;


    if (!user) {

        console.warn(
            "⚠️ Cannot load progress: no logged in user."
        );

        return null;

    }


    try {

        /* ==========================
              FIRESTORE USER DOCUMENT
        ========================== */

        const userRef =
            doc(
                db,
                "users",
                user.uid
            );


        const snap =
            await getDoc(userRef);


        if (!snap.exists()) {

            console.warn(
                "⚠️ No Firestore progress found."
            );

            return null;

        }


        /* ==========================
              LOAD DATA
        ========================== */

        const data =
            snap.data();


        userData = {

            ...(userData || {}),

            ...data

        };


        console.log(
            "☁️ User Progress Loaded:",
            data
        );


        return data;

    }

    catch (error) {

        console.error(
            "❌ Progress Load Error:",
            error
        );


        return null;

    }

}

/* ==========================================
   COURSE OWNERSHIP
========================================== */


/* ==========================================
   GET PURCHASED COURSES
========================================== */

export async function getPurchasedCourses() {

    const user =
        currentUser ||
        await authReady;


    if (!user) {

        console.warn(
            "⚠️ Cannot load purchased courses: no logged in user."
        );

        return [];

    }


    try {

        const userRef =
            doc(
                db,
                "users",
                user.uid
            );


        const snap =
            await getDoc(userRef);


        if (!snap.exists()) {

            return [];

        }


        const data =
            snap.data();


        const purchasedCourses =
            data.purchasedCourses;


        if (!Array.isArray(purchasedCourses)) {

            return [];

        }


        console.log(
            "🎓 Purchased Courses Loaded:",
            purchasedCourses
        );


        return purchasedCourses;

    }

    catch (error) {

        console.error(
            "❌ Purchased Courses Load Error:",
            error
        );


        return [];

    }

}


/* ==========================================
   SAVE PURCHASED COURSE
========================================== */

export async function savePurchasedCourse(
    courseId
) {

    const user =
        currentUser ||
        await authReady;


    if (!user) {

        console.warn(
            "⚠️ Cannot save purchased course: no logged in user."
        );

        return false;

    }


    if (!courseId) {

        console.warn(
            "⚠️ Invalid course ID."
        );

        return false;

    }


    try {

        const userRef =
            doc(
                db,
                "users",
                user.uid
            );


        const snap =
            await getDoc(userRef);


        let purchasedCourses = [];


        if (snap.exists()) {

            const data =
                snap.data();


            if (
                Array.isArray(
                    data.purchasedCourses
                )
            ) {

                purchasedCourses =
                    data.purchasedCourses;

            }

        }


        if (
            !purchasedCourses.includes(
                courseId
            )
        ) {

            purchasedCourses.push(
                courseId
            );

        }


        await setDoc(
            userRef,
            {
                purchasedCourses
            },
            {
                merge: true
            }
        );


        userData = {

            ...(userData || {}),

            purchasedCourses

        };


        console.log(
            "🎓 Course Ownership Saved:",
            courseId
        );


        return true;

    }

    catch (error) {

        console.error(
            "❌ Course Ownership Save Error:",
            error
        );


        return false;

    }

}