function sayHello() {
  alert("Hello! Welcome to my portfolio 🚀");
}

function submitForm() {
  let name = document.getElementById("name").value;

  if (name === "") {
    document.getElementById("message").innerText = "Please enter your name!";
  } else {
    document.getElementById("message").innerText =
      "Thank you " + name + ", I will contact you soon!";
  }
}