// REVEAL ANIMATION
function revealOnScroll(){
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach(el=>{
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < windowHeight - 120){
            el.classList.add('active');
        } else {
            el.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);


// BUTTON ANIMATION
const buttons = document.querySelectorAll(".buy-btn");

buttons.forEach(btn=>{
    btn.addEventListener("click", ()=>{
        btn.innerText = "Mengarahkan...";
    });
});