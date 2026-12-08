const message = document.getElementById("resultMessage");
document.getElementById("searchBtn")?.addEventListener("click", () => {
  const budget = document.getElementById("budget").value;
  const expertise = document.getElementById("expertise").value;
  const hearings = document.getElementById("hearings").value;
  message.textContent = `Showing sample ${expertise.toLowerCase()} lawyer matches${budget !== "0" ? ` within ₹${Number(budget).toLocaleString("en-IN")}` : ""}${hearings !== "0" ? ` with at least ${hearings} hearings handled` : ""}. Connect this page to your Lawyer API for live results.`;
});
document.getElementById("sort")?.addEventListener("change", e => {
  message.textContent = `Sort selected: ${e.target.options[e.target.selectedIndex].text}. Apply this option to your API query when integrating the backend.`;
});
document.querySelectorAll(".compare").forEach(btn => btn.addEventListener("click", () => {
  btn.textContent = btn.textContent === "Added" ? "Compare" : "Added";
  message.textContent = "Lawyer added to comparison (sample interaction).";
}));
document.querySelectorAll(".select-lawyer").forEach(btn => btn.addEventListener("click", () => {
  message.textContent = "Lawyer selected (sample interaction). Connect this button to your case-request workflow.";
}));
