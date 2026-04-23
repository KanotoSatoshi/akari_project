// REVEAL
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


// FORM → WHATSAPP
document.getElementById("waForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const text = `Halo, saya ${name}%0AEmail: ${email}%0APesan: ${message}`;

    const phone = "6281234567890"; // GANTI NOMOR KAMU

    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
});