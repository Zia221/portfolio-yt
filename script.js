    function toggleMenu() {
      document.getElementById('nav-links').classList.toggle('show');
    }
    function submitForm(e) {
      e.preventDefault();
      alert('Thanks for your message!');
    }
    const animatedElements = document.querySelectorAll('.animate');
    window.addEventListener('scroll', () => {
      animatedElements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
          el.classList.add('show');
        }
      });
    });