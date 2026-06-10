/* =========================================================
   Logesh — Portfolio (Pure Vanilla JS)
   ========================================================= */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        // -------- Year in footer --------
        var yearEl = document.getElementById('year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();

        // -------- Navbar scroll effect --------
        var navbar = document.getElementById('navbar');
        var onScroll = function () {
            if (window.scrollY > 30) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // -------- Mobile nav toggle --------
        var navToggle = document.getElementById('navToggle');
        var navLinks = document.getElementById('navLinks');
        if (navToggle && navLinks) {
            navToggle.addEventListener('click', function () {
                navToggle.classList.toggle('open');
                navLinks.classList.toggle('open');
            });
            // Close menu when a link is clicked
            navLinks.querySelectorAll('a').forEach(function (a) {
                a.addEventListener('click', function () {
                    navToggle.classList.remove('open');
                    navLinks.classList.remove('open');
                });
            });
        }

        // -------- Active link on scroll --------
        var sections = ['home', 'about', 'skills', 'projects', 'contact']
            .map(function (id) { return document.getElementById(id); })
            .filter(Boolean);
        var navAnchors = document.querySelectorAll('.nav-link');

        var setActive = function () {
            var pos = window.scrollY + 120;
            var current = sections[0];
            for (var i = 0; i < sections.length; i++) {
                if (sections[i].offsetTop <= pos) current = sections[i];
            }
            navAnchors.forEach(function (a) {
                a.classList.toggle('active', a.getAttribute('href') === '#' + current.id);
            });
        };
        window.addEventListener('scroll', setActive, { passive: true });
        setActive();

        // -------- Reveal on scroll (IntersectionObserver) --------
        var reveals = document.querySelectorAll('.reveal');
        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
            reveals.forEach(function (el) { io.observe(el); });
        } else {
            reveals.forEach(function (el) { el.classList.add('visible'); });
        }

        // -------- Skill meter fill on view --------
        var skillCards = document.querySelectorAll('.skill-card');
        if ('IntersectionObserver' in window) {
            var meterIo = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        var lvl = entry.target.getAttribute('data-level') || '70';
                        var bar = entry.target.querySelector('.meter span');
                        if (bar) bar.style.width = lvl + '%';
                        meterIo.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.4 });
            skillCards.forEach(function (c) { meterIo.observe(c); });
        } else {
            skillCards.forEach(function (c) {
                var lvl = c.getAttribute('data-level') || '70';
                var bar = c.querySelector('.meter span');
                if (bar) bar.style.width = lvl + '%';
            });
        }

        // -------- Typed effect in hero --------
        var typed = document.getElementById('typed');
        if (typed) {
            var phrases = [
                'B.Tech AI & Data Science Student',
                'Web Developer',
                'Machine Learning Enthusiast',
                'Problem Solver'
            ];
            var pi = 0, ci = 0, deleting = false;

            function tick() {
                var current = phrases[pi];
                if (!deleting) {
                    ci++;
                    typed.textContent = current.slice(0, ci);
                    if (ci === current.length) {
                        deleting = true;
                        return setTimeout(tick, 1600);
                    }
                    return setTimeout(tick, 55);
                } else {
                    ci--;
                    typed.textContent = current.slice(0, ci);
                    if (ci === 0) {
                        deleting = false;
                        pi = (pi + 1) % phrases.length;
                        return setTimeout(tick, 220);
                    }
                    return setTimeout(tick, 28);
                }
            }
            tick();
        }

        // -------- Cursor glow (desktop only) --------
        var glow = document.getElementById('cursorGlow');
        var isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
        if (glow && isFinePointer) {
            glow.style.opacity = '1';
            window.addEventListener('mousemove', function (e) {
                glow.style.left = e.clientX + 'px';
                glow.style.top = e.clientY + 'px';
            });
            window.addEventListener('mouseleave', function () { glow.style.opacity = '0'; });
            window.addEventListener('mouseenter', function () { glow.style.opacity = '1'; });
        }

        // -------- Subtle parallax for blobs --------
        var blobs = document.querySelectorAll('.blob');
        var raf = null;
        window.addEventListener('mousemove', function (e) {
            if (raf) return;
            raf = requestAnimationFrame(function () {
                var x = (e.clientX / window.innerWidth - 0.5) * 20;
                var y = (e.clientY / window.innerHeight - 0.5) * 20;
                blobs.forEach(function (b, i) {
                    var f = (i + 1) * 0.6;
                    b.style.transform = 'translate(' + (x * f) + 'px,' + (y * f) + 'px)';
                });
                raf = null;
            });
        });

        // -------- Smooth scroll for in-page anchors --------
        document.querySelectorAll('a[href^="#"]').forEach(function (a) {
            a.addEventListener('click', function (e) {
                var id = a.getAttribute('href');
                if (id.length > 1) {
                    var target = document.querySelector(id);
                    if (target) {
                        e.preventDefault();
                        var top = target.getBoundingClientRect().top + window.scrollY - 70;
                        window.scrollTo({ top: top, behavior: 'smooth' });
                    }
                }
            });
        });

        // -------- Back to top --------
        var toTop = document.getElementById('toTop');
        if (toTop) {
            toTop.addEventListener('click', function () {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    });
})();
