const S = window.SITE;
document.title = document.title.replace("ExoRig", S.name);
document.querySelectorAll("[data-site]").forEach(el => {
  const v = S[el.dataset.site];
  if (el.dataset.attr) el.setAttribute(el.dataset.attr, v); else el.textContent = v;
});
// A download without its link yet
document.querySelectorAll('[data-site^="downloadUrl"]').forEach(el => {
  if (S[el.dataset.site]) return;
  el.textContent = el.textContent.startsWith("VST3") ? el.textContent + ": coming soon" : "Coming soon";
  el.removeAttribute("href"); el.classList.add("off");
});
document.querySelectorAll("[data-needs]").forEach(el => el.hidden = !S[el.dataset.needs]);
