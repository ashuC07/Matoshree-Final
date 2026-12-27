// WhatsApp help button. The number is set in content.js.
(() => {
  const url = text => `https://wa.me/${MESS.help}?text=${encodeURIComponent(text)}`;
  const topics = [["Join the mess","Hello, I want to join Matoshree Mess."], ["Fees and cash payment","Hello, I have a question about my mess fees."],
    ["My QR card is not working","Hello, my Matoshree QR card is not working."], ["Something else","Hello, I need help with Matoshree Mess."]];
  const btn = document.createElement("button"), panel = document.createElement("div");
  btn.className = "wa-toggle"; btn.type = "button"; btn.setAttribute("aria-label", "WhatsApp help"); btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.200A8.500 8.500 0 1 1 21 11.500z"/><path d="M8.5 11.500h.01M12.500 11.500h.01M16.500 11.500h.01"/></svg>';
  panel.className = "wa-panel"; panel.id = "waPanel"; panel.hidden = true; btn.setAttribute("aria-controls", panel.id);
  panel.innerHTML = "<b>Need help?</b><p>Message us on WhatsApp.</p>" + topics.map(([label, text]) => `<a href="${url(text)}" target="_blank" rel="noopener">${label}</a>`).join("");
  const set = open => { panel.hidden = !open; btn.setAttribute("aria-expanded", String(open)); };
  btn.onclick = () => set(panel.hidden);
  addEventListener("keydown", e => e.key === "Escape" && set(false));
  addEventListener("click", e => { if (!panel.contains(e.target) && !btn.contains(e.target)) set(false); });
  document.body.append(panel, btn);
  document.querySelectorAll("[data-wa]").forEach(a => a.href = url("Hello, I need help with Matoshree Mess."));
  document.querySelectorAll("[data-year]").forEach(e => e.textContent = new Date().getFullYear());
})();
