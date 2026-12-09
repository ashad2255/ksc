document.addEventListener('DOMContentLoaded', function () {
    // Fix missing PNG/JPG images -> use SVG versions
    document.querySelectorAll('img').forEach(function (img) {
        var s = img.getAttribute('src') || '';
        if (s.indexOf('logo.png') !== -1) {
            img.src = s.replace('logo.png', 'logo.svg');
        } else if (s.indexOf('banner1.png') !== -1 || s.indexOf('banner1.jpg') !== -1) {
            img.src = s.replace(/banner1\.(png|jpg)/, 'banner.svg');
        } else if (s.indexOf('meeting.jpg') !== -1) {
            img.src = s.replace('meeting.jpg', 'banner.svg');
        }
    });

    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function () {
            navMenu.classList.toggle('open');
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }

    // Mobile dropdown toggle
    document.querySelectorAll('.nav-menu > li > button').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            if (window.innerWidth <= 700) {
                e.preventDefault();
                this.parentElement.classList.toggle('open');
            }
        });
    });

    // Hero Slider
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dots button');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    let current = 0;
    let timer;

    function showSlide(n) {
        if (!slides.length) return;
        slides.forEach(function (s) { s.classList.remove('active'); });
        dots.forEach(function (d) { d.classList.remove('active'); });
        current = (n + slides.length) % slides.length;
        slides[current].classList.add('active');
        if (dots[current]) dots[current].classList.add('active');
    }

    function next() { showSlide(current + 1); }
    function prev() { showSlide(current - 1); }

    function startAuto() {
        timer = setInterval(next, 5000);
    }
    function stopAuto() {
        clearInterval(timer);
    }

    if (slides.length) {
        showSlide(0);
        startAuto();

        if (nextBtn) nextBtn.addEventListener('click', function () { stopAuto(); next(); startAuto(); });
        if (prevBtn) prevBtn.addEventListener('click', function () { stopAuto(); prev(); startAuto(); });

        dots.forEach(function (dot, i) {
            dot.addEventListener('click', function () {
                stopAuto();
                showSlide(i);
                startAuto();
            });
        });
    }

    // Contact form demo
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const orig = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> পাঠানো হয়েছে!';
            btn.disabled = true;
            setTimeout(function () {
                btn.innerHTML = orig;
                btn.disabled = false;
                form.reset();
            }, 2500);
        });
    }
});
