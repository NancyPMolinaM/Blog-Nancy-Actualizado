document.getElementById("formulario").addEventListener("submit", function (e) {
  e.preventDefault();

  const respuestasCorrectas = {
    p1: "2",
    p2: "taekwondo",
    p3: "argentina",
    p4: "análisis de sistemas",
    p5: "ifts n16",
  };

  let puntaje = 0;
  const form = e.target;

  for (let clave in respuestasCorrectas) {
    const respuestaUsuario = form[clave].value.trim().toLowerCase();
    if (respuestaUsuario === respuestasCorrectas[clave]) {
      puntaje += 2;
    }
  }

  const resultado = document.getElementById("resultado");
  let mensaje = "";

  if (puntaje === 10) {
    mensaje = "¡Felicitaciones! Obtuvo el máximo puntaje.";
  } else if (puntaje >= 7) {
    mensaje = "Muy bien, casi perfecto.";
  } else if (puntaje >= 5) {
    mensaje = "Bien, pero podés conocernos mejor.";
  } else if (puntaje >= 3) {
    mensaje = "Te falta conocer más sobre el blog.";
  } else {
    mensaje =
      "Tomate un tiempo para ver nuestro blog y conocernos mejor. ¡Hasta pronto!";
  }

  resultado.textContent = `Puntaje: ${puntaje} - ${mensaje}`;
});
