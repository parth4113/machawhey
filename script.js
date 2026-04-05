const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });

    // Close nav when a link is clicked
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            // Close Nav
            nav.classList.remove('nav-active');

            // Reset Animations
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                }
            });

            // Reset Burger
            burger.classList.remove('toggle');
        });
    });
}

const addToCart = (productName) => {
    alert(`${productName} has been added to your cart!`);
    // In a real app, this would add to a cart state/object
}

const app = () => {
    navSlide();

    const shopBtn = document.getElementById('shop-now-btn');
    const heroContent = document.getElementById('hero-content');
    const heroSection = document.querySelector('.hero');
    const featuresSection = document.getElementById('features');
    const productsSection = document.getElementById('products');

    const links = {
        home: document.querySelector('a[href="#home"]'),
        products: document.querySelector('a[href="#products"]'),
        features: document.querySelector('a[href="#features"]'),
        contact: document.querySelector('a[href="#contact"]')
    };

    // Helper to check current mode
    const isHomeMode = () => {
        return heroSection.style.display !== 'none';
    };

    // Unified Transition Function
    const transitionTo = (targetMode, scrollTargetId) => {
        // 1. Fade OUT current view
        if (isHomeMode()) {
            heroContent.classList.add('fade-out');
            if (featuresSection) featuresSection.classList.add('fade-out');
        } else {
            productsSection.classList.remove('active');
            productsSection.classList.add('fade-out'); // Add fade-out for scaling effect
        }

        // 2. Trigger Warp Speed
        if (window.startWarp) window.startWarp();

        // 3. Wait for warp peak, then switch and scroll
        setTimeout(() => {
            if (targetMode === 'products') {
                // Switch to Products View
                if (heroSection) heroSection.style.display = 'none';
                if (featuresSection) featuresSection.style.display = 'none';

                productsSection.style.display = 'block';
                productsSection.classList.remove('fade-out');

                // Trigger Reflow
                void productsSection.offsetWidth;
                productsSection.classList.add('active');
            } else {
                // Switch to Home View (Hero + Features)
                productsSection.style.display = 'none';
                productsSection.classList.remove('active');
                productsSection.classList.remove('fade-out');

                if (heroSection) heroSection.style.display = 'flex';
                if (featuresSection) featuresSection.style.display = 'block';

                // Fade IN
                void heroContent.offsetWidth;
                heroContent.classList.remove('fade-out');
                if (featuresSection) featuresSection.classList.remove('fade-out');
            }

            // 4. Scroll to Target
            const target = scrollTargetId ? document.querySelector(scrollTargetId) : null;
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }

        }, 600); // 600ms matches the peak of the new 1200ms warp animation
    };

    // Event Listeners
    if (shopBtn) {
        shopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            transitionTo('products', '#products');
        });
    }

    if (links.home) {
        links.home.addEventListener('click', (e) => {
            e.preventDefault();
            transitionTo('home', '#home');
        });
    }

    if (links.products) {
        links.products.addEventListener('click', (e) => {
            e.preventDefault();
            transitionTo('products', '#products');
        });
    }

    if (links.features) {
        links.features.addEventListener('click', (e) => {
            e.preventDefault();
            transitionTo('home', '#features');
        });
    }

    if (links.contact) {
        links.contact.addEventListener('click', (e) => {
            e.preventDefault();
            transitionTo('home', '#contact');
        });
    }
}

app();