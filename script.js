// ==========================
// ANIMATED COUNTERS
// ==========================

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute('data-target');
        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText =
            Math.ceil(current + increment);

            setTimeout(updateCounter, 20);

        }else{

            counter.innerText = target;

        }

    };

    updateCounter();

});

// ==========================
// MOBILE MENU
// ==========================

const menuBtn =
document.querySelector('.menu-btn');

const navLinks =
document.querySelector('.nav-links');

if(menuBtn){

    menuBtn.addEventListener('click', () => {

        if(navLinks.style.display === 'flex'){

            navLinks.style.display = 'none';

        }else{

            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '80px';
            navLinks.style.right = '20px';
            navLinks.style.background = '#1e293b';
            navLinks.style.padding = '20px';
            navLinks.style.borderRadius = '12px';
            navLinks.style.gap = '15px';

        }

    });

}

// ==========================
// SCROLL ANIMATION
// ==========================

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

},

{
    threshold: 0.1
}

);

const hiddenElements = document.querySelectorAll(

'.skill-card, .project-card, .cert-card, .stat-card, .highlight'

);

hiddenElements.forEach((el) => observer.observe(el));

// ==========================
// SMOOTH ACTIVE NAVIGATION
// ==========================

const sections =
document.querySelectorAll('section');

const navItems =
document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute('id');

        }

    });

    navItems.forEach(link => {

        link.classList.remove('active');

        if(link.getAttribute('href')
        === `#${current}`){

            link.classList.add('active');

        }

    });

});

// ==========================
// PROJECT IMAGE HOVER EFFECT
// ==========================

const projectImages =
document.querySelectorAll('.project-gallery img');

projectImages.forEach(img => {

    img.addEventListener('mouseenter', () => {

        img.style.transform =
        'scale(1.05)';

    });

    img.addEventListener('mouseleave', () => {

        img.style.transform =
        'scale(1)';

    });

});

// ==========================
// SCROLL TO TOP BUTTON
// ==========================

const topBtn =
document.createElement('button');

topBtn.innerHTML = '↑';

topBtn.style.position = 'fixed';
topBtn.style.bottom = '25px';
topBtn.style.right = '25px';
topBtn.style.width = '50px';
topBtn.style.height = '50px';
topBtn.style.border = 'none';
topBtn.style.borderRadius = '50%';
topBtn.style.background = '#3b82f6';
topBtn.style.color = '#fff';
topBtn.style.fontSize = '20px';
topBtn.style.cursor = 'pointer';
topBtn.style.display = 'none';
topBtn.style.zIndex = '999';

document.body.appendChild(topBtn);

window.addEventListener('scroll', () => {

    if(window.scrollY > 500){

        topBtn.style.display = 'block';

    }else{

        topBtn.style.display = 'none';

    }

});

topBtn.addEventListener('click', () => {

    window.scrollTo({

        top:0,
        behavior:'smooth'

    });

});

// ==========================
// PAGE LOADED MESSAGE
// ==========================

console.log(
'Portfolio Loaded Successfully'
);