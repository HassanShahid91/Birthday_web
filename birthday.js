function wishBirthday() {
  const name = prompt("Enter the birthday person's name:");

  if (!name) {
    alert("Name is required!");
    return;
  }

  document.getElementById("message").innerText =
    `🎉 Happy Birthday, ${name}! 🎉
May your day be filled with joy, success, and cake! 🎂`;
}
