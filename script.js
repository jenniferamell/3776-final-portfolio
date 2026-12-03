//Does not actually send an email right now
document.getElementById('contactForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const verification = document.getElementById('verification');
    const valid = e.target.checkValidity();
    verification.textContent = valid ?'Successfully sent!' : 'Please recheck your fields.';
    if (valid) e.target.reset();
});

