function submitForm() {
  
  const nameInput = document.getElementById("Name");
  const name = nameInput.value.trim();

  if (name !== "") {
    alert("Slayy, " + name + "! Your information has been submitted honey");
  } else {
    alert("Honey, u haven't enter your name");
  }
}
