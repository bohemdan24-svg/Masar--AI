/* ==========================================
        MASAR AI V3
        MAIN SCRIPT.JS
========================================== */


/* =========================
        PAGE LOADER
========================= */

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});



/* =========================
        MOBILE MENU
========================= */


const menu = document.querySelector(".menu");

const navLinks = document.querySelector(".nav-links");


if(menu){

    menu.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

    });

}




/* =========================
        NAVBAR SCROLL
========================= */


const navbar = document.querySelector(".navbar");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }


});





/* =========================
        DARK MODE
========================= */


const themeToggle = document.querySelector(".theme-toggle");


if(themeToggle){


themeToggle.addEventListener("click",()=>{


    document.body.classList.toggle("dark");


    let icon = themeToggle.querySelector("i");


    if(document.body.classList.contains("dark")){

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    }

    else{

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

    }


});


}






/* =========================
        SMOOTH SCROLL
========================= */


document.querySelectorAll('a[href^="#"]').forEach(link=>{


    link.addEventListener("click",function(e){


        let target = document.querySelector(this.getAttribute("href"));


        if(target){

            e.preventDefault();


            target.scrollIntoView({

                behavior:"smooth"

            });

        }


    });


});

/* =========================
        SCROLL REVEAL
========================= */


const revealElements = document.querySelectorAll(
    ".reveal, .feature-card, .service-card, .project-card, .step, .stat-card, .career-card, .road-item, .tool-card, .timeline-item"
);


const revealObserver = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add("show");


        }


    });


},{
    threshold:.15
});



revealElements.forEach(el=>{


    revealObserver.observe(el);


});





/* =========================
        COUNTER ANIMATION
========================= */


const counters = document.querySelectorAll(".counter");


const counterObserver = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            const counter = entry.target;


            const target = +counter.dataset.target;


            let count = 0;


            const updateCounter = ()=>{


                const increment = target / 100;


                if(count < target){


                    count += increment;


                    counter.innerText = Math.ceil(count);


                    setTimeout(updateCounter,20);


                }

                else{


                    counter.innerText = target;


                }


            };


            updateCounter();


            counterObserver.unobserve(counter);


        }


    });


},{
    threshold:.5

});



counters.forEach(counter=>{


    counterObserver.observe(counter);


});






/* =========================
        SCROLL PROGRESS
========================= */


const progressBar = document.querySelector(".scroll-progress");


window.addEventListener("scroll",()=>{


    if(progressBar){


        let scrollTop =
        document.documentElement.scrollTop;


        let height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;


        let progress =
        (scrollTop / height) * 100;


        progressBar.style.width =
        progress + "%";


    }


});







/* =========================
        BACK TO TOP
========================= */


const topButton = document.querySelector(".top-btn");



window.addEventListener("scroll",()=>{


    if(topButton){


        if(window.scrollY > 500){


            topButton.classList.add("show-top");


        }

        else{


            topButton.classList.remove("show-top");


        }


    }


});




if(topButton){


    topButton.addEventListener("click",()=>{


        window.scrollTo({

            top:0,

            behavior:"smooth"

        });


    });


}

/* ==========================================
        AI BACKGROUND CANVAS
========================================== */


const canvas = document.getElementById("ai-bg");


if(canvas){


const ctx = canvas.getContext("2d");


let particles = [];


function resizeCanvas(){


    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;


}


resizeCanvas();


window.addEventListener("resize",resizeCanvas);




class Particle{


    constructor(){


        this.x = Math.random()*canvas.width;

        this.y = Math.random()*canvas.height;

        this.size = Math.random()*3+1;

        this.speedX = Math.random()*1-0.5;

        this.speedY = Math.random()*1-0.5;


    }



    update(){


        this.x += this.speedX;

        this.y += this.speedY;



        if(this.x < 0 || this.x > canvas.width){

            this.speedX *= -1;

        }


        if(this.y < 0 || this.y > canvas.height){

            this.speedY *= -1;

        }


    }




    draw(){


        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI*2
        );


        ctx.fillStyle =
        "rgba(0,200,255,.5)";


        ctx.fill();


    }


}




function createParticles(){


    particles=[];


    for(let i=0;i<80;i++){


        particles.push(new Particle());


    }


}


createParticles();





function animateParticles(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );



    particles.forEach(p=>{


        p.update();

        p.draw();


    });



    requestAnimationFrame(animateParticles);


}



animateParticles();



}






/* ==========================================
        MOUSE GLOW EFFECT
========================================== */


const glow = document.createElement("div");


glow.className="mouse-glow";


document.body.appendChild(glow);



document.addEventListener("mousemove",(e)=>{


    glow.style.left =
    e.clientX + "px";


    glow.style.top =
    e.clientY + "px";


});







/* ==========================================
        BUTTON RIPPLE EFFECT
========================================== */


document.querySelectorAll(".btn").forEach(button=>{


    button.addEventListener("click",(e)=>{


        const ripple =
        document.createElement("span");


        ripple.className="ripple";


        const rect =
        button.getBoundingClientRect();



        ripple.style.left =
        e.clientX - rect.left + "px";


        ripple.style.top =
        e.clientY - rect.top + "px";



        button.appendChild(ripple);



        setTimeout(()=>{


            ripple.remove();


        },600);



    });


});







/* ==========================================
        ACTIVE NAV LINK
========================================== */


const sections =
document.querySelectorAll("section");


const navItems =
document.querySelectorAll(".nav-links a");



window.addEventListener("scroll",()=>{


let current="";



sections.forEach(section=>{


    const sectionTop =
    section.offsetTop - 150;


    if(window.scrollY >= sectionTop){


        current = section.getAttribute("id");


    }


});



navItems.forEach(link=>{


    link.classList.remove("active");



    if(link.getAttribute("href") === "#"+current){


        link.classList.add("active");


    }


});


});

