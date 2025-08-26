let form = document.getElementById("form");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
alert("Name: " + name +  "Email: " + email +  "Password: " +  password);
});