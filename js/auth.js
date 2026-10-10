/* ==========================================
        MASAR AI V6
        AUTH PAGE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    animateCounter(50, 0);
    animateCounter(200, 1);
    animateCounter(1000, 2);

});

function animateCounter(target, index){

    const counters =
    document.querySelectorAll(".auth-stat h2");

    const counter =
    counters[index];

    if(!counter) return;

    let value = 0;

    const speed = Math.max(10, Math.floor(target / 40));

    const timer = setInterval(()=>{

        value += speed;

        if(value >= target){

            value = target;

            clearInterval(timer);

        }

        counter.textContent = value + "+";

    },30);

}

/* ==========================================
        SHOW / HIDE PASSWORD
========================================== */

const passwordInput =
document.getElementById("password");

const togglePassword =
document.getElementById("togglePassword");

if(passwordInput && togglePassword){

    togglePassword.addEventListener("click",()=>{

        const isPassword =
        passwordInput.type === "password";

        passwordInput.type =
        isPassword ? "text" : "password";

        togglePassword.innerHTML =
        isPassword
        ? '<i class="fas fa-eye-slash"></i>'
        : '<i class="fas fa-eye"></i>';

    });

}