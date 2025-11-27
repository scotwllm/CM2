document.getElementById("send-button").addEventListener("click", sendMessage);
document.getElementById("chat-input").addEventListener("keydown", function (e) {
  if (e.key === "Enter") sendMessage();
});

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, function (m) {
    return ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[m];
  });
}

async function sendMessage() {
  const inputBox = document.getElementById("chat-input");
  const chat = document.getElementById("chat-messages");
  const input = inputBox.value.trim();
  if (!input) return;

  // Display user message
  const userDiv = document.createElement("div");
  userDiv.innerHTML = `<strong>You:</strong> ${input}`;
  chat.appendChild(userDiv);
  inputBox.value = "";
  chat.scrollTop = chat.scrollHeight;

  try {
    const response = await fetch("http://localhost:4000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input })
    });

    const data = await response.json();

    // Display assistant response
    const botDiv = document.createElement("div");
    botDiv.innerHTML = `<strong>Dr. Colorman:</strong> ${data.reply}`;
    chat.appendChild(botDiv);
    chat.scrollTop = chat.scrollHeight;

  } catch (error) {
    console.error("Error:", error);
    const errorDiv = document.createElement("div");
    errorDiv.innerHTML = `<strong>Dr. Colorman:</strong> Sorry, something went wrong.`;
    chat.appendChild(errorDiv);
  }
}
