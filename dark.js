const btn = document.getElementById("toggle");

if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark");
}

btn.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("mode",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};
