
const navButtons = document.querySelectorAll(".nav-links button");


const sections = document.querySelectorAll(".content-section");


const logoutBtn = document.getElementById("logoutBtn");
const logoutModal = document.getElementById("logoutModal");
const confirmLogout = document.getElementById("confirmLogout");
const cancelLogout = document.getElementById("cancelLogout");


navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
   
    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

   
    sections.forEach((sec) => sec.classList.remove("active"));

    
    const target = btn.getAttribute("data-section");

    if (target === "home") {
      document.getElementById("homeSection").classList.add("active");
    } else if (target === "live") {
      document.getElementById("streamsSection").classList.add("active");
    } else if (target === "recordings") {
      document.getElementById("recordingsSection").classList.add("active");
    } else if (target === "about") {
      document.getElementById("aboutSection").classList.add("active");
    } else if (target === "contact") {
      document.getElementById("contactSection").classList.add("active");
    }

   
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});


logoutBtn.addEventListener("click", () => {
  logoutModal.style.display = "flex";
});

cancelLogout.addEventListener("click", () => {
  logoutModal.style.display = "none";
});

confirmLogout.addEventListener("click", () => {
  logoutModal.style.display = "none";
  window.location.href = "index.html"; // redirect to login page
});


window.addEventListener("click", (e) => {
  if (e.target === logoutModal) {
    logoutModal.style.display = "none";
  }
});
