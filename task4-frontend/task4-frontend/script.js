document.addEventListener('DOMContentLoaded', function () {
    
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.id = 'scrollTopBtn';
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.title = 'Scroll to top';
    document.body.appendChild(scrollTopBtn);

    // Monitor scrolling to toggle button visibility
    window.addEventListener('scroll', function () {
        if (window.scrollY > 100) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });


    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (contactForm.checkValidity()) {
            
                const name = document.getElementById('contactName').value;
                const email = document.getElementById('contactEmail').value;
                const subject = document.getElementById('contactSubject').value;
                const message = document.getElementById('contactMessage').value;

                
                const modalMessage = document.getElementById('modalMessage');
                modalMessage.innerHTML = `
                    <p>Hi <strong>${name}</strong>,</p>
                    <p>Your message on <strong>"${subject}"</strong> has been successfully sent!</p>
                    <p class="mb-0">A verification confirmation email is scheduled for: <strong>${email}</strong>.</p>
                `;


                const contactModalEl = document.getElementById('contactModal');
                const contactModal = new bootstrap.Modal(contactModalEl);
                contactModal.show();

                contactForm.reset();
                contactForm.classList.remove('was-validated');
            } else {
            
                contactForm.classList.add('was-validated');
            }
        }, false);

  
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function () {
                if (input.checkValidity()) {
                    input.classList.remove('is-invalid');
                }
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const toggleButton = document.getElementById('toggleModeButton');

    function getThemeIcon(theme) {
        if (theme === 'dark-mode') {
            return `
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M12 3.75a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V4.5a.75.75 0 0 1 .75-.75Zm0 13.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75ZM4.5 11.25a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-1.5 0v-.75a.75.75 0 0 1 .75-.75Zm14.25 0a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-1.5 0v-.75a.75.75 0 0 1 .75-.75ZM6.55 6.55a.75.75 0 0 1 1.06 0l.53.53a.75.75 0 0 1-1.06 1.06l-.53-.53a.75.75 0 0 1 0-1.06Zm9.89 9.89a.75.75 0 0 1 1.06 0l.53.53a.75.75 0 1 1-1.06 1.06l-.53-.53a.75.75 0 0 1 0-1.06ZM6.55 17.45a.75.75 0 0 1 0-1.06l.53-.53a.75.75 0 1 1 1.06 1.06l-.53.53a.75.75 0 0 1-1.06 0Zm9.89-9.89a.75.75 0 0 1 0-1.06l.53-.53a.75.75 0 1 1 1.06 1.06l-.53.53a.75.75 0 0 1-1.06 0ZM12 8.25A3.75 3.75 0 1 1 12 15.75A3.75 3.75 0 0 1 12 8.25Z" fill="currentColor"/>
                </svg>
            `;
        }

        return `
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M20.3 15.3A7.5 7.5 0 0 1 8.7 3.7a8.25 8.25 0 1 0 11.6 11.6Z" fill="currentColor"/>
            </svg>
        `;
    }

    function applyTheme(theme) {
        document.body.classList.remove('dark-mode', 'light-mode');
        document.body.classList.add(theme);

        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('dark-mode', 'light-mode');
            section.classList.add(theme);
        });
        const footer = document.getElementById('footer');
        if (footer) {
            footer.classList.remove('dark-mode', 'light-mode');
            footer.classList.add(theme);
        }
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            navbar.classList.remove('dark-mode', 'light-mode');
            navbar.classList.add(theme);
            const navbarBrand = document.querySelector(".navbar-brand");
            if (navbarBrand) {
                navbarBrand.classList.remove('dark-mode', 'light-mode');
                navbarBrand.classList.add(theme);
            }
            document.querySelectorAll('.nav-item').forEach(li => {
                li.classList.remove('dark-mode', 'light-mode');
                li.classList.add(theme);
            });
        }
        const tables = document.querySelectorAll('.table');
        tables.forEach(table => {
           if (table.classList.contains('table-dark')) {
            if(theme === 'light-mode') {
             const th = table.querySelectorAll('th');
                th.forEach(header => {
                    header.style.backgroundColor = '#E6E9EF';
                });}
                table.classList.remove('table-dark');
                table.classList.add('table-light');

               
            } else if (table.classList.contains('table-light')) {
                if(theme === 'dark-mode') {
                const th = table.querySelectorAll('th');
                th.forEach(header => {
                    header.style.backgroundColor = '#07090d';
                });}
                table.classList.remove('table-light');
                table.classList.add('table-dark');
           };
        });
        document.querySelectorAll('.card-body ').forEach(card => {
            card.classList.remove('dark-mode', 'light-mode');
            card.classList.add(theme);
        });
        document.querySelectorAll('.form-control').forEach(input => {
            input.classList.remove('dark-mode', 'light-mode');
            input.classList.add(theme);
        });


        localStorage.setItem('theme', theme);

        if (toggleButton) {
            toggleButton.innerHTML = getThemeIcon(theme);
            toggleButton.setAttribute('aria-label', theme === 'dark-mode' ? 'Switch to light mode' : 'Switch to dark mode');
            toggleButton.title = theme === 'dark-mode' ? 'Switch to light mode' : 'Switch to dark mode';
            toggleButton.classList.remove('btn-dark', 'btn-light');
            toggleButton.classList.add(theme === 'dark-mode' ? 'btn-light' : 'btn-dark');
        }
    }

    const savedTheme = localStorage.getItem('theme') || 'dark-mode';
    applyTheme(savedTheme);

    if (toggleButton) {
        toggleButton.addEventListener('click', function () {
            const currentTheme = document.body.classList.contains('dark-mode') ? 'dark-mode' : 'light-mode';
            const nextTheme = currentTheme === 'dark-mode' ? 'light-mode' : 'dark-mode';
            applyTheme(nextTheme);
        });
    }
});