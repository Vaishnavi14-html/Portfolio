document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  const navigation = document.getElementById("mainNav");
  if (navigation && window.bootstrap) {
    navigation.querySelectorAll("a.nav-link").forEach(link => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992) {
          bootstrap.Collapse.getOrCreateInstance(navigation).hide();
        }
      });
    });
  }
});
