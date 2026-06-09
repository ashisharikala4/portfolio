/* script.js - shared behavior for portfolio
   - toggles mobile nav
   - highlights active nav link
   - smooth scroll for same-page anchors
   - contact form validation (client-side)
*/
(function(){
  'use strict';

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if(navToggle && primaryNav){
    navToggle.addEventListener('click', ()=>{
      const open = primaryNav.getAttribute('data-open') === 'true';
      primaryNav.setAttribute('data-open', !open);
      navToggle.setAttribute('aria-expanded', String(!open));
    });

    // Close nav with Escape
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape' && primaryNav.getAttribute('data-open') === 'true'){
        primaryNav.setAttribute('data-open','false');
        navToggle.setAttribute('aria-expanded','false');
        navToggle.focus();
      }
    });
  }

  // Active link highlight based on current filename
  const links = document.querySelectorAll('.nav-link');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path || (href === 'index.html' && path === '')){
      a.classList.add('active');
      a.setAttribute('aria-current','page');
    }
  });

  // Smooth scrolling for same-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.setAttribute('tabindex','-1');
        target.focus({preventScroll:true});
        window.scrollTo({top: target.getBoundingClientRect().top + window.scrollY - 80, behavior:'smooth'});
      }
    });
  });

  // Contact form validation and accessible messaging
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    const status = document.getElementById('form-messages') || document.getElementById('formStatus') || document.getElementById('form-status');

    // Floating labels: mark filled when value present
    const fields = contactForm.querySelectorAll('.form-field input, .form-field textarea');
    fields.forEach(el=>{
      const input = el;
      const toggle = ()=>{
        if(input.value && input.value.trim() !== '') input.classList.add('filled'); else input.classList.remove('filled');
      };
      input.addEventListener('input', toggle);
      input.addEventListener('blur', toggle);
      // initialize
      toggle();
    });

    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      if(status){ status.textContent = ''; status.classList.remove('error'); status.classList.remove('success'); }

      // Clear previous field errors
      ['name','email','subject','message'].forEach(id=>{
        const el = document.getElementById(id+'-error');
        if(el) el.textContent = '';
      });

      const data = new FormData(contactForm);
      const name = (data.get('name')||'').toString().trim();
      const email = (data.get('email')||'').toString().trim();
      const subject = (data.get('subject')||'').toString().trim();
      const message = (data.get('message')||'').toString().trim();

      const errors = {};
      if(!name) errors.name = 'Please enter your name.';
      if(!email) errors.email = 'Please enter your email.'; else if(!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Please enter a valid email address.';
      if(!subject) errors.subject = 'Please provide a subject.';
      if(!message) errors.message = 'Please enter a message.';

      // Show field errors
      Object.keys(errors).forEach(key=>{
        const el = document.getElementById(key+'-error');
        if(el) el.textContent = errors[key];
      });

      if(Object.keys(errors).length){
        if(status){ status.textContent = 'Please fix the highlighted errors.'; status.classList.add('error'); }
        const firstError = document.querySelector('.field-error:not(:empty)');
        if(firstError){ const input = firstError.previousElementSibling; if(input) input.focus(); }
        return;
      }

      // Simulate form send and success message
      if(status){ status.textContent = 'Sending message...'; }
      setTimeout(()=>{
        if(status){ status.textContent = 'Thanks — your message has been sent.'; status.classList.remove('error'); status.classList.add('success'); }
        contactForm.reset();
        // remove filled class
        fields.forEach(f=>f.classList.remove('filled'));
      }, 700);
    });
  }
})();
