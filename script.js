const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function(){

    alert("Welcome to Netflix Clone!");

});



// FAQ TOGGLE

const questions = document.querySelectorAll(".question");

questions.forEach(function(question){

    question.addEventListener("click", function(){

        question.classList.toggle("active");

    });

});



// NAVBAR BACKGROUND ON SCROLL

window.addEventListener("scroll", function(){

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.classList.add("nav-active");

    }
    else{

        nav.classList.remove("nav-active");

    }

});