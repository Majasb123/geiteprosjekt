
const questionEls = document.querySelectorAll('.question')   
const plusMinusEl = document.querySelectorAll('.plus-minus')

for (const question of questionEls){
    question.addEventListener("click",function(){

        question.closest('.panel').classList.toggle("active");

    });
    
}

const faqContainerEl = document.querySelector(".faq-container")
const byttFargeEl = document.querySelector(".byttFarge")


byttFargeEl.addEventListener("click", byttFarge)

function byttFarge(){
    const r = Math.floor(Math.random()*256)
    const g = Math.floor(Math.random()*256)
    const b = Math.floor(Math.random()*256)

    faqContainerEl.style.backgroundColor = `rgb(${r},${g},${b})`

} 

const geiteKortEls = document.querySelectorAll(".geite-kort")

for (const kort of geiteKortEls){
    kort.addEventListener("click", function(){
        kort.classList.toggle("active")

    });
}

const burgerContainerEl = document.querySelector(".burger-container")
const navLinksEl = document.querySelector(".nav-links")

burgerContainerEl.addEventListener("click", function(){
    burgerContainerEl.classList.toggle("active")
    navLinksEl.classList.toggle("active")
});