//Does not actually send an email right now
const contactForm = document.getElementById('contactForm');
if(contactForm){
contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const verification = document.getElementById('verification');
    const valid = e.target.checkValidity();
    verification.textContent = valid ?'Successfully sent!' : 'Please recheck your fields.';
    if (valid) e.target.reset();
}); }

const button = document.querySelector('.button');
const circle = document.querySelector('.circle');

button.addEventListener('click', ()=>{
    const isNowVisible = circle.classList.toggle('isVisible');
    button.textContent= isNowVisible ?'Click to hide the circle' : 'Click to reveal a circle'
});