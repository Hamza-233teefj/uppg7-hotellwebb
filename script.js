// Väntar på att hela sidan ska laddas
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelector('ul');

    // Skapar hamburgermenyn-knappen automatiskt
    const menuBtn = document.createElement('button');
    menuBtn.innerHTML = '☰';
    menuBtn.className = 'menu-toggle';
    menuBtn.setAttribute('aria-label', 'Visa meny');

    // Lägger till knappen i nav-fältet
    navbar.prepend(menuBtn);

    // När man klickar på knappen, visa/dölj menyn
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
});