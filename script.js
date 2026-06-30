document.addEventListener('DOMContentLoaded', () => {
    
    // Select HTML elements
    const modal = document.getElementById('donateModal');
    const openModalBtns = document.querySelectorAll('.open-donate');
    const closeModalBtn = document.querySelector('.close-modal');
    const amtButtons = document.querySelectorAll('.amt-btn');
    const customAmtInput = document.getElementById('customAmount');
    const donationForm = document.getElementById('donationForm');
    const contactForm = document.getElementById('contactForm');

    // Open Modal Event
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'flex';
        });
    });

    // Close Modal Event via click "X"
    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close Modal Event via clicking outside content box
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Handle Donation fixed option selection clicks
    amtButtons.forEach(button => {
        button.addEventListener('click', () => {
            amtButtons.forEach(b => b.classList.remove('active'));
            button.classList.add('active');
            customAmtInput.value = ''; // clear input box if static button selected
        });
    });

    // Clear static button states if user starts typing custom pricing
    customAmtInput.addEventListener('input', () => {
        amtButtons.forEach(b => b.classList.remove('active'));
    });

    // Handle Donation Form submission
    donationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let chosenAmount = customAmtInput.value;
        
        if(!chosenAmount) {
            const activeBtn = document.querySelector('.amt-btn.active');
            chosenAmount = activeBtn ? activeBtn.getAttribute('data-amt') : 0;
        }

        alert(`Thank you for choosing to donate $${chosenAmount}! Redirecting to sandbox payment gate...`);
        modal.style.display = 'none';
        donationForm.reset();
    });

    // Handle Contact Form Submit event
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message was submitted successfully. We will respond within 48 business hours.');
        contactForm.reset();
    });
});
