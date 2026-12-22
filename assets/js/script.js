// LogicLooms portfolio: small, dependency-free behaviour.
(function () {
    'use strict';

    document.documentElement.classList.add('js');

    // Mobile menu
    var toggle = document.querySelector('.nav-toggle');
    var links = document.getElementById('nav-links');

    function setMenu(open) {
        if (!toggle || !links) return;
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        links.classList.toggle('is-open', open);
    }

    if (toggle && links) {
        toggle.addEventListener('click', function () {
            setMenu(toggle.getAttribute('aria-expanded') !== 'true');
        });
        links.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setMenu(false);
        });
    }

    // Header background once the page scrolls
    var header = document.querySelector('.site-header');
    function onScroll() {
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Highlight the nav link of the section in view
    var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    if ('IntersectionObserver' in window && navLinks.length) {
        var byId = {};
        navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var link = byId[entry.target.id];
                if (!link || !entry.isIntersecting) return;
                navLinks.forEach(function (a) { a.classList.remove('is-active'); });
                link.classList.add('is-active');
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        Object.keys(byId).forEach(function (id) {
            var section = document.getElementById(id);
            if (section) spy.observe(section);
        });
    }

    // Reveal cards as they scroll into view
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -40px 0px' });
        reveals.forEach(function (el) { io.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }

    // Project filters
    var filters = document.querySelectorAll('.filter');
    var cards = document.querySelectorAll('.project-card');
    filters.forEach(function (button) {
        button.addEventListener('click', function () {
            var value = button.getAttribute('data-filter');
            filters.forEach(function (b) {
                var active = b === button;
                b.classList.toggle('is-active', active);
                b.setAttribute('aria-pressed', String(active));
            });
            cards.forEach(function (card) {
                card.hidden = value !== 'all' && card.getAttribute('data-cat') !== value;
                card.classList.add('is-visible');
            });
        });
    });

    // Current year in the footer
    var year = document.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
})();
