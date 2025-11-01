


(function(){
  'use strict';

  
  function showSubmissionNoticeIfPresent(){
    const noticeElement = document.getElementById('notice');
    if(!noticeElement) return;

    
    const params = new URLSearchParams(window.location.search);
    const fromContact = params.get('sent') === '1' || window.location.hash === '#thanks';

    if(fromContact){
      const submitterName = params.get('firstName') || 'there';
      noticeElement.textContent = `Thanks, ${submitterName}! Your message was captured locally for this demo.`;
      noticeElement.classList.add('show');
     
      history.replaceState({}, document.title, window.location.pathname);
    }
  }

  
  function bindContactForm(){
    const form = document.getElementById('contactForm');
    if(!form) return;

    form.addEventListener('submit', function handleContactSubmit(ev){
      ev.preventDefault();

      const formData = new FormData(form);
      const submission = {
        firstName: formData.get('firstName')?.toString().trim(),
        lastName: formData.get('lastName')?.toString().trim(),
        contactNumber: formData.get('contactNumber')?.toString().trim(),
        emailAddress: formData.get('emailAddress')?.toString().trim(),
        message: formData.get('message')?.toString().trim(),
        submittedAt: new Date().toISOString()
      };

     
      const key = 'contactSubmissions';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.push(submission);
      localStorage.setItem(key, JSON.stringify(existing));

      
      const qp = new URLSearchParams({ sent: '1', firstName: submission.firstName || '' });
      window.location.href = `index.html?${qp.toString()}`;
    });
  }

  
  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', () => {
      showSubmissionNoticeIfPresent();
      bindContactForm();
    });
  } else {
    showSubmissionNoticeIfPresent();
    bindContactForm();
  }
})();
