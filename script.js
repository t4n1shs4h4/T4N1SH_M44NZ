const nameInput = document.getElementById("name");
const output = document.getElementById("output");

document.getElementById("greet").addEventListener("click", () => {
  const name = nameInput.value.trim();
  output.textContent = name ? `Hello, ${name}!` : "Please type your name first.";
});
