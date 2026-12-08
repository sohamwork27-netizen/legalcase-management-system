(async function () {
  const mount = document.getElementById("sidebar-mount");
  if (!mount) return;
  try {
    const response = await fetch("shared.html");
    if (!response.ok) throw new Error("Could not load shared.html");
    mount.innerHTML = await response.text();
    const current = document.body.dataset.page;
    mount.querySelectorAll(".side-nav a").forEach(link => {
      if (link.dataset.page === current) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  } catch (error) {
    console.error(error);
    mount.innerHTML = '<aside class="sidebar"><a class="brand" href="dashboard.html">Legal Case Portal</a><p>Start this project with a local web server to load the shared navigation.</p></aside>';
  }
})();
