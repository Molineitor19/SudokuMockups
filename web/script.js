const toggleBtn = document.querySelector('.btn-toggle');
const body = document.body;
const logo = document.getElementById('logo-sudoku');

// Arrancamos en modo claro
body.classList.add('claro');
logo.src = "imagenes/LogoFC.png";

toggleBtn.addEventListener('click', () => {
  if (body.classList.contains('oscuro')) {
    body.classList.remove('oscuro');
    body.classList.add('claro');
    logo.src = "imagenes/LogoFC.png"; // Logo claro
  } else {
    body.classList.remove('claro');
    body.classList.add('oscuro');
    logo.src = "imagenes/LogoFO.png"; // Logo oscuro
  }
});
