document.addEventListener('DOMContentLoaded', () => {
    // 1. Obsługa mobilnego menu
    const mobileToggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav');

    mobileToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        // Efekt hamburgera (ikona X)
        mobileToggle.classList.toggle('open');
    });

    // Zamknięcie menu po kliknięciu w link na telefonie
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileToggle.classList.remove('open');
        });
    });

    // 2. Animacja "Fade In" oraz animacja liczb
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    // Funkcja do animacji licznika
    const animateNumbers = (element) => {
        const target = +element.getAttribute('data-target');
        const duration = 2000; // 2 sekundy
        const step = target / (duration / 16); // 16ms = ~60fps
        
        let current = 0;
        
        const updateNumber = () => {
            current += step;
            if(current < target) {
                element.innerText = Math.ceil(current);
                requestAnimationFrame(updateNumber);
            } else {
                element.innerText = target;
                // Dodajemy znak "+" jeśli liczba jest duża, dla efektu
                if(target > 50) element.innerText += '+';
            }
        };
        updateNumber();
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Jeśli element ma klasę stat-item, uruchom licznik
                if(entry.target.classList.contains('stat-item')) {
                    const numberEl = entry.target.querySelector('.number');
                    if(numberEl) animateNumbers(numberEl);
                }
                
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });

    // 3. Obsługa formularza kontaktowego (Toast symulujący wysyłkę)
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Zapobiega przeładowaniu strony
            
            // Zmiana tekstu przycisku na czas "wysyłania"
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Wysyłanie...';
            btn.style.opacity = '0.7';
            btn.style.pointerEvents = 'none';

            // Symulacja requestu do serwera (np. fetch API)
            setTimeout(() => {
                // Pokazanie powiadomienia Toast
                toast.classList.add('show');
                
                // Czyszczenie formularza
                contactForm.reset();
                
                // Przywrócenie przycisku
                btn.innerHTML = originalText;
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';

                // Ukrycie powiadomienia po 4 sekundach
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 4000);
            }, 1200);
        });
    }
});