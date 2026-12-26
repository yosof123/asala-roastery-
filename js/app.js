// التحقق من النموذج
document.getElementById('contactForm').addEventListener('submit', function(e) {
    const email = document.getElementById('email').value;
    if(!email.includes('@')) {
        alert("يرجى إدخال بريد إلكتروني صحيح!");
        e.preventDefault();
    } else {
        alert("شكراً لتواصلك معنا!");
    }
});

// إضافة تأثير بسيط عند تمرير الفأرة على الصور
const images = document.querySelectorAll('img');
images.forEach(img => {
    img.addEventListener('mouseover', () => {
        img.style.transform = "scale(1.05)";
        img.style.transition = "0.5s";
    });
    img.addEventListener('mouseout', () => {
        img.style.transform = "scale(1)";
    });
});
