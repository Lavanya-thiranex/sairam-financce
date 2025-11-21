document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    // Mobile Menu Toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 1)';
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Google Sheets Script URL
    // IMPORTANT: Replace this URL with your own deployed Google Apps Script Web App URL
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyoVtU_hYdTo8x0iiduKSMiOYZSkTGhmI3DxxzKPNe6RL7xHpNVBStkpnz0N2YeCe2i/exec';

    // Helper function to handle form submission
    const submitToGoogleSheets = (form, modalToClose = null) => {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerText;

        submitBtn.disabled = true;
        submitBtn.innerText = 'Submitting...';

        fetch(SCRIPT_URL, {
            method: 'POST',
            body: new FormData(form)
        })
            .then(response => {
                if (response.ok) {
                    alert("Thank you! Your request has been submitted successfully. We will contact you soon.");
                    form.reset();
                    if (modalToClose) {
                        closeModal();
                    }
                } else {
                    throw new Error('Network response was not ok.');
                }
            })
            .catch(error => {
                console.error('Error!', error.message);
                alert("Something went wrong. Please try again later or contact us directly.");
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerText = originalBtnText;
            });
    };

    // Form Submission Handler (Main Contact Form)
    const loanForm = document.getElementById('loanForm');
    if (loanForm) {
        loanForm.addEventListener('submit', (e) => {
            e.preventDefault();
            submitToGoogleSheets(loanForm);
        });
    }

    // Modal Logic
    const modal = document.getElementById('contact-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const modalForm = document.getElementById('modalLoanForm');

    // Open Modal Function
    function openModal(e) {
        if (e) e.preventDefault();
        modal.style.display = 'flex';
        // Small delay to allow display:flex to apply before adding show class for transition
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
    }

    // Close Modal Function
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300); // Match transition duration
    }

    // Event Listeners for "Apply Now" buttons
    const applyButtons = document.querySelectorAll('a[href="#contact"]');
    applyButtons.forEach(btn => {
        // Check if it's not the main nav link (optional, but "Contact Us" in nav usually scrolls)
        // Let's make the "Apply Now" buttons in Hero and Services open the modal.
        if (btn.classList.contains('btn') || btn.classList.contains('service-link')) {
            btn.addEventListener('click', openModal);
        }
    });

    // Close button event
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Click outside modal to close
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Modal Form Submission
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            submitToGoogleSheets(modalForm, true);
        });
    }
});
