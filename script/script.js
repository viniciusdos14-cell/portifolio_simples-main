let header = document.querySelector('header');
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    header.classList.toggle('shadow', window.scrollY > 0);
});

menu.onclick = () => {
    navbar.classList.toggle('active');
};
menu.onscroll = () => {
    navbar.classList.remove('active');
};


let darkmode = document.querySelector('#darkmode');

darkmode.onclick = () => {
    if (darkmode.classList.contains('bx-moon')) {
        darkmode.classList.replace('bx-moon', 'bx-sun');
        document.body.classList.add('active');
    } else {
        darkmode.classList.replace('bx-sun', 'bx-moon');
        document.body.classList.remove('active');
    }
};

const downloadCvFromForm = document.querySelector('#downloadCvFromForm');
if (downloadCvFromForm) {
    downloadCvFromForm.addEventListener('click', () => {
        const name = document.querySelector('#contactName')?.value.trim();
        const email = document.querySelector('#contactEmail')?.value.trim();
        const message = document.querySelector('#contactMessage')?.value.trim();

        if (!name || !email || !message) {
            alert('Por favor, preencha Nome, Email e Mensagem antes de enviar.');
            return;
        }

        const mailto = `mailto:mvinicius25@hotmail.com?subject=${encodeURIComponent('Contato pelo site')}&body=${encodeURIComponent(
            `Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`
        )}`;

        window.location.href = mailto;
    });
}

