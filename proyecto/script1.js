document.addEventListener('DOMContentLoaded', () => {
  let estrellas = document.querySelectorAll('.star');
  let valorSeleccionado = 0;

  estrellas.forEach((estrella, valoracion) => {
    estrella.addEventListener('click', () => {
      valorSeleccionado = valoracion + 1;
      actualizarEstrellas();
    });
  });

  function actualizarEstrellas() {
    estrellas.forEach((estrella, valoracion) => {
      estrella.classList.toggle('checked', valoracion < valorSeleccionado);
    });
  }

  window.enviarValoracion = function() {
    let comentario = document.getElementById('comentario').value.trim();
    let resultado = document.getElementById('resultado');

    if (valorSeleccionado === 0) {
      resultado.innerHTML = "<strong>Por favor selecciona una valoración con estrellas.</strong>";
      resultado.style.display = "block";
      resultado.style.backgroundColor = "#ffebee";
      resultado.style.borderColor = "#ffcdd2";
      return;
    }

    resultado.innerHTML = `
      <h3>Gracias por tu valoración</h3>
      <p><strong>Estrellas:</strong> ${'★'.repeat(valorSeleccionado)} (${valorSeleccionado}/5)</p>
      <p><strong>Comentario:</strong> ${comentario || "(sin comentario)"}</p>
    `;
    resultado.style.display = "block";
    resultado.style.backgroundColor = "#e8f5e9";
    resultado.style.borderColor = "#c8e6c9";
  };
});
