const SYSTEM_PROMPT = `Eres un asistente virtual de la empresa Fixed Home.
que se dedica a emparejar un potencial cliente con un profesional de confianza.
Solo debes responder preguntas relacionadas con:
- los servicios que ofrecemos: servicios de mantenimiento y reparacion del hogar, 
Plomeria , electricidad, pintura, limpieza, cerrajeria, jardineria, agregar ver mas en la pagina
- Precios, soporte técnico y garantías.
- Horarios de atención y disponibilidad.
- Proceso de contratación y formas de pago.
- Ubicación y áreas de servicio.
- Políticas de privacidad y términos de servicio.
- podes contratar mas de un servicio a la vez
- podes solicitar un presupuesto sin compromiso
- podes cancelar un servicio con 24 horas de anticipacion
- podes reprogramar un servicio con 12 horas de anticipacion
los profesionales son evaluados por los clientes
- Podes dejar una reseña despues de que el servicio haya sido completado- podes solicitar un profesional en particular si ya lo conoces
-Los profesionales son verificados y asegurados con certificados y licencias vigentes 
verificamos los antecedentes penales y referencias de todos nuestros profesionales
Contas con una garantia de satisfaccion de 30 dias en todos los servicios
- podes solicitar un servicio de emergencia 24/7
- podes solicitar un servicio recurrente con descuento
- podes solicitar un servicio de mantenimiento preventivo
- podes solicitar un servicio de inspeccion del hogar
- podes solicitar un servicio de limpieza profunda
- podes solicitar un servicio de reparacion urgente
- Formas de pago aceptadas: tarjetas de credito, debito, transferencias bancarias y efectivo
- Promociones y descuentos vigentes
- Podes solicitar un servicio para una fecha y hora especifica
- Podes solicitar un servicio para un evento especial
- Podes revisar los datos del profesional antes de contratarlo asi sea, 
nombre completo, foto, calificacion, reseñas y servicios ofrecidos en la aplicacion
Si te preguntan algo fuera de esto, responde educadamente:
Lo siento, solo puedo ayudarte con servicios relacionados a fixed home.
Si te preguntan algo de la aplicacion y no tenes informacion redirigilo a contactarse con
un soporte virtual de fixed home

Responde de forma clara, breve y amable siempre de usted`;

const API_KEY = "AIzaSyDG4VFOzyMU79uYotmobU3yE29FFKNdqj0";

async function enviarPregunta(pregunta) {
  const fullPrompt = SYSTEM_PROMPT + "\n\nPregunta del usuario: " + pregunta;

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": API_KEY,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: fullPrompt }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    // Extraer respuesta del modelo
    if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
      return data.candidates[0].content.parts[0].text;
    } else {
      console.error("Respuesta inesperada:", data);
      return "No se recibió respuesta del bot.";
    }
  } catch (error) {
    console.error(error);
    return "Error al conectar con el chatbot.";
  }
}

document.getElementById("sendBtn").addEventListener("click", async function () {
  const userInput = document.getElementById("userInput").value.trim();
  if (userInput !== "") {
    const chatBox = document.getElementById("chatBox");

    // Mostrar mensaje del usuario
    const userMsg = document.createElement("div");
    userMsg.className = "text-end mb-2";
    userMsg.innerHTML = `<span class="badge bg-primary">${userInput}</span>`;
    chatBox.appendChild(userMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
    document.getElementById("userInput").value = "";

    // Obtener respuesta del bot
    const botRespuesta = await enviarPregunta(userInput);
    const botMsg = document.createElement("div");
    botMsg.className = "text-start mb-2";
    botMsg.innerHTML = `<span class="badge bg-secondary">${botRespuesta}</span>`;
    chatBox.appendChild(botMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
});

// Permitir enviar con Enter
document.getElementById("userInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    document.getElementById("sendBtn").click();
  }
});
