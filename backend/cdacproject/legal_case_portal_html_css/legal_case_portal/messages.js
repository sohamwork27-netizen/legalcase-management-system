document.getElementById("messageForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("messageInput");
  const value = input.value.trim();
  if (!value) return;
  const bubble = document.createElement("div");
  bubble.className = "bubble sent";
  bubble.textContent = value;
  document.querySelector(".chat-messages").appendChild(bubble);
  input.value = "";
});
document.querySelectorAll(".conversation").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".conversation").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
}));
