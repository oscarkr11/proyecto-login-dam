document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    if(usuario === "admin" && password === "1234") {
        alert("Login exitoso!");
    } else {
        alert("Usuario o contraseña incorrectos");
    }
});
console.log("Prueba de cambio para pull request");
