let total = 0;

function guardarArchivo() {
    let input = document.getElementById("archivo");
    let lista = document.getElementById("listaArchivos");
    let progreso = document.getElementById("progreso");

    if (input.files.length > 0) {
        let archivo = input.files[0];
        let nombre = archivo.name;
        let extension = nombre.split(".").pop().toLowerCase();

        let tipo = "otro";

        if (extension === "pdf") tipo = "pdf";
        else if (extension === "doc" || extension === "docx") tipo = "word";
        else if (extension === "jpg" || extension === "png" || extension === "jpeg") tipo = "imagen";

        progreso.style.width = "0%";

        let porcentaje = 0;
        let intervalo = setInterval(() => {
            porcentaje += 10;
            progreso.style.width = porcentaje + "%";

            if (porcentaje >= 100) {
                clearInterval(intervalo);

                let li = document.createElement("li");
                li.setAttribute("data-tipo", tipo);
                li.innerHTML = `
                    📄 ${nombre}
                    <button onclick="eliminarArchivo(this)">Eliminar</button>
                `;

                lista.appendChild(li);

                total++;
                document.getElementById("totalArchivos").innerText = total;
                document.getElementById("miModal").style.display = "flex";
            }
        }, 100);
    }
}

function eliminarArchivo(boton) {
    boton.parentElement.remove();
    total--;
    document.getElementById("totalArchivos").innerText = total;
}

function cerrarModal() {
    document.getElementById("miModal").style.display = "none";
}

function filtrarArchivos() {
    let filtro = document.getElementById("filtroTipo").value;
    let archivos = document.querySelectorAll("#listaArchivos li");

    archivos.forEach(archivo => {
        if (filtro === "todos") {
            archivo.style.display = "flex";
        } else {
            if (archivo.getAttribute("data-tipo") === filtro) {
                archivo.style.display = "flex";
            } else {
                archivo.style.display = "none";
            }
        }
    });
}


const canvas = document.getElementById("particulas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particulas = [];

for (let i = 0; i < 80; i++) {
    particulas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3,
        dx: Math.random() - 0.5,
        dy: Math.random() - 0.5
    });
}

function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(179,0,0,0.5)";

    particulas.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    requestAnimationFrame(animar);
}

animar();
function buscarArchivo() {
    let input = document.getElementById("buscador").value.toLowerCase();
    let archivos = document.querySelectorAll("#listaArchivos li");

    archivos.forEach(archivo => {
        let texto = archivo.textContent.toLowerCase();

        if (texto.includes(input)) {
            archivo.style.display = "flex";
        } else {
            archivo.style.display = "none";
        }
    });
}