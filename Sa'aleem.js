document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Please fill in all required fields.");
    return;
  }

  alert("Thank you, " + name + "! Your message has been sent.");
  this.reset();
});
