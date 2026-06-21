const responses = {
  "hola": "¡Hola! ¿Cómo estás?",
  "adiós": "¡Adiós! Que tengas un buen día.",
  "adios": "¡Adiós! Que tengas un buen día.",
  "cómo estás": "Estoy bien, gracias por preguntar.",
  "como estas": "Estoy bien, gracias por preguntar.",
  "qué puedes hacer": "Puedo responder a tus preguntas básicas.",
  "que puedes hacer": "Puedo responder a tus preguntas básicas.",
  "ayuda": "Puedes escribirme: hola, cómo estás, qué puedes hacer o adiós.",
  "gracias": "¡De nada! Estoy aquí para ayudarte."
};

const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");

function addMessage(message, type) {
  const messageElement = document.createElement("div");

  messageElement.classList.add("message");

  if (type === "user") {
    messageElement.classList.add("user-message");
  } else {
    messageElement.classList.add("bot-message");
  }

  messageElement.textContent = message;
  chatMessages.appendChild(messageElement);

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateBotResponse(userMessage) {
  const normalizedMessage = userMessage.toLowerCase().trim();

  if (responses[normalizedMessage]) {
    return responses[normalizedMessage];
  } else {
    return "Lo siento, no entiendo esa pregunta. Intenta escribir: hola, cómo estás, qué puedes hacer o ayuda.";
  }
}

function sendMessage() {
  const message = userInput.value.trim();

  if (message === "") {
    return;
  }

  addMessage(message, "user");

  const botResponse = generateBotResponse(message);

  setTimeout(() => {
    addMessage(botResponse, "bot");
  }, 500);

  userInput.value = "";
}

sendButton.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});