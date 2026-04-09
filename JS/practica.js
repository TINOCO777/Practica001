function add() {
    const nombreInput = document.getElementById('nombre');
    const nombre = nombreInput.value.trim();

    if (nombre === "") {
        alert("El campo no puede estar vacío");
        return;
    }

    if (nombre.length < 3) {
        alert("El nombre debe tener al menos 3 caracteres");
        return;
    }

    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    if (!soloLetras.test(nombre)) {
        alert("Solo se permiten letras");
        return;
    }

    const lista = document.getElementById('lista');
    const items = lista.getElementsByTagName('li');

    for (let i = 0; i < items.length; i++) {
        if (items[i].textContent.toLowerCase() === nombre.toLowerCase()) {
            alert("Ese nombre ya está en la lista");
            return;
        }
    }

    const li = document.createElement('li');
    li.textContent = nombre;
    lista.appendChild(li);

    nombreInput.value = "";
}