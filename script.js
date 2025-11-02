// Cuenta regresiva y redirección al cuestionario
document.addEventListener("DOMContentLoaded", () => {
  const boton = document.getElementById("iniciarCuestionario");
  const cuenta = document.getElementById("cuentaRegresiva");

  if (boton) {
    boton.addEventListener("click", () => {
      let contador = 10;
      cuenta.textContent = `Comenzamos en ${contador}...`;

      const intervalo = setInterval(() => {
        contador--;
        cuenta.textContent = `Comenzamos en ${contador}...`;

        if (contador === 0) {
          clearInterval(intervalo);
          window.location.href = "cuestionario.html";
        }
      }, 1000);
    });
  }
});

// Reloj digital
function actualizarReloj() {
  const ahora = new Date();
  const dias = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
  ];
  const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  const diaSemana = dias[ahora.getDay()];
  const dia = ahora.getDate();
  const mes = meses[ahora.getMonth()];
  const año = ahora.getFullYear();

  let horas = ahora.getHours();
  const minutos = ahora.getMinutes().toString().padStart(2, "0");
  const segundos = ahora.getSeconds().toString().padStart(2, "0");
  const ampm = horas >= 12 ? "PM" : "AM";
  horas = horas % 12 || 12;

  const reloj = `${diaSemana} ${dia} de ${mes} de ${año} — ${horas}:${minutos}:${segundos} ${ampm}`;
  document.getElementById("reloj").textContent = reloj;
}

setInterval(actualizarReloj, 1000);
