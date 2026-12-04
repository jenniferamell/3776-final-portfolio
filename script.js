//Does not actually send an email right now
const contactForm = document.getElementById('contactForm');

const customMessages = {
    name: 'Please enter your name.',
    userEmail: 'Please enter a valid email address.',
    userMessage: 'Please write a message.'
};

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const verification = document.getElementById('verification');
        const form = e.currentTarget;

        if (form.checkValidity()) {
            verification.textContent = 'Successfully sent!';
            form.reset();
            return;
        }

        const formControls = Array.from(form.elements);
        const invalidFields = formControls.filter(
            (field) => typeof field.checkValidity === 'function' && !field.checkValidity()
        );

        const issues = invalidFields.map((field) => {
            const fieldKey = field.name || field.id;
            const customMessage = customMessages[fieldKey];
            if (customMessage) {
                return customMessage;
            }
            const customLabel = field.dataset.label;
            const linkedLabel = field.labels?.[0]?.textContent?.replace('*', '').trim();
            const fieldName = customLabel || linkedLabel || fieldKey || 'This field';
            return `${fieldName}: ${field.validationMessage}`;
        });

        verification.textContent = issues.join('. ');

        const firstInvalidField = form.querySelector(':invalid');
        if (firstInvalidField) {
            firstInvalidField.focus();
        }
    });
}

const button = document.querySelector('.button');
const circle = document.querySelector('.circle');

button.addEventListener('click', ()=>{
    const isNowVisible = circle.classList.toggle('isVisible');
    button.textContent= isNowVisible ?'Click to hide the circle' : 'Click to reveal a circle'
});