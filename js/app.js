// قائمة الموبايل
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if(menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// التحقق من النموذج (في صفحة التواصل)
const form = document.querySelector('form');
if(form) {
    form.addEventListener('submit', (e) => {
        const email = document.getElementById('email').value;
        if(!email.includes('@')) {
            alert('يرجى إدخال بريد إلكتروني صحيح!');
            e.preventDefault();
        }
    });
}
