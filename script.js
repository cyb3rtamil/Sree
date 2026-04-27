document.addEventListener('DOMContentLoaded', () => {
    const introLoader = document.getElementById('intro-loader');
    const mainContent = document.getElementById('main-content');
    const toastBtn = document.getElementById('virtual-toast');
    const heroImg = document.querySelector('.hero-img');
    const heroImgPaths = Array.from(document.querySelectorAll('.hidden-images span')).map(s => s.innerText);

    // 1. Four Panel Panoramic Intro
    const panels = document.querySelectorAll('.panel');
    const panelDate = document.getElementById('intro-date');
    const introWish = document.getElementById('intro-message');
    
    // Step 1: Panels slide up
    setTimeout(() => {
        panels.forEach(p => p.classList.add('active'));
        
        // Step 2: Date reveals
        setTimeout(() => {
            panelDate.classList.add('visible');
            
            // Step 3: Transition to Site
            setTimeout(() => {
                panelDate.style.opacity = '0';
                panelDate.style.transform = 'translateY(-20px)';
                
                setTimeout(() => {
                    panelDate.classList.add('hidden');
                    introWish.classList.remove('hidden');
                    setTimeout(() => {
                        introWish.classList.add('visible');
                        
                        setTimeout(() => {
                            introLoader.style.opacity = '0';
                            setTimeout(() => {
                                introLoader.style.display = 'none';
                                mainContent.style.display = 'block';
                                setTimeout(() => {
                                    mainContent.style.opacity = '1';
                                }, 100);
                            }, 1000);
                        }, 2000);
                    }, 50);
                }, 1000);
            }, 3000);
        }, 1200);
    }, 100);

    // 2. Hero Image Morph Slider (Smooth Slide)
    const sliderTrack = document.querySelector('.hero-slider-track');
    let currentHeroIdx = 0;
    const totalSlides = 3;

    setInterval(() => {
        currentHeroIdx = (currentHeroIdx + 1) % totalSlides;
        const offset = -(currentHeroIdx * (100 / totalSlides));
        sliderTrack.style.transform = `translateX(${offset}%)`;
    }, 5000);

    // 3. Scroll Reveal
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                el.classList.add('visible');
            }
        });
    };
    window.addEventListener('scroll', reveal);
    reveal();

    // 3. Scroll Reveal
    toastBtn.addEventListener('click', () => {
        confetti({
            particleCount: 200,
            spread: 90,
            origin: { y: 0.7 },
            colors: ['#ff758c', '#ff7eb3', '#7afcff', '#ffffff']
        });
    });
});
