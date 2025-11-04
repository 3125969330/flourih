// ===========================
// FUNCIONES DE NAVEGACIÓN
// ===========================
function mostrarSeccion(seccion) {
    const secciones = ['inicio', 'test', 'ayuda', 'contacto', 'chat'];
    secciones.forEach(sec => {
        document.getElementById(sec).style.display = (sec === seccion) ? 'block' : 'none';
    });
}

// ===========================
// DATOS DE PREGUNTAS POR DIMENSIÓN
// ===========================
const preguntas = {
    ansiedad: [
        "Me siento nervioso/a a menudo",
        "Me preocupo excesivamente",
        "Me cuesta relajarme"
    ],
    depresion: [
        "Me siento triste la mayor parte del tiempo",
        "Pierdo interés en cosas que antes disfrutaba",
        "Me siento sin energía"
    ],
    autoestima: [
        "Me siento inseguro/a respecto a mis capacidades",
        "Me critico mucho",
        "Me comparo negativamente con otros"
    ],
    adicciones: [
        "Paso demasiado tiempo en redes sociales",
        "Me siento mal si no reviso mis dispositivos",
        "Mi rendimiento académico o social se ve afectado"
    ]
};

// ===========================
// INICIAR TEST POR DIMENSIÓN
// ===========================
function iniciarBot(dimension) {
    const testSection = document.getElementById('test');
    testSection.innerHTML = `<h2>📝 Test de ${dimension.charAt(0).toUpperCase() + dimension.slice(1)}</h2>
        <form id="formularioTest"></form>
    `;

    const form = document.getElementById('formularioTest');

    preguntas[dimension].forEach((pregunta) => {
        const label = document.createElement('label');
        label.textContent = pregunta;
        label.innerHTML += `<input type="number" name="${dimension}" min="0" max="5" required>`;
        form.appendChild(label);
        form.appendChild(document.createElement('br'));
    });

    const botonEnviar = document.createElement('button');
    botonEnviar.textContent = "Enviar";
    botonEnviar.type = "submit";
    form.appendChild(botonEnviar);

    form.addEventListener('submit', function(e){
        e.preventDefault();
        calcularResultados();
    });
}

// ===========================
// CALCULAR RESULTADOS Y ASIGNAR BOT
// ===========================
let botAsignado = '';
let primerMensaje = true; // para mostrar el mensaje largo solo la primera vez

function calcularResultados() {
    const dimensiones = Object.keys(preguntas);
    const promedios = {};

    dimensiones.forEach(dim => {
        const inputs = Array.from(document.querySelectorAll(`input[name="${dim}"]`));
        if(inputs.length > 0) {
            const suma = inputs.reduce((acc, inp) => acc + parseInt(inp.value), 0);
            promedios[dim] = suma / inputs.length;
        } else {
            promedios[dim] = 0;
        }
    });

    const maxPromedio = Math.max(...Object.values(promedios));

    if(promedios.depresion === maxPromedio){
        botAsignado = 'Ally';
    } else if(promedios.ansiedad === maxPromedio){
        botAsignado = 'Zen';
    } else if(promedios.autoestima === maxPromedio){
        botAsignado = 'Echo';
    } else if(promedios.adicciones === maxPromedio){
        botAsignado = 'Eunoia';
    } else {
        botAsignado = 'Aurora';
    }

    // Mostrar resumen
    const testSection = document.getElementById('test');
    let resumenHTML = '<h3>📊 Resultados</h3>';
    for(const dim in promedios){
        resumenHTML += `<p>${dim.charAt(0).toUpperCase() + dim.slice(1)}: ${promedios[dim].toFixed(2)}</p>`;
    }
    resumenHTML += `<p>Bot asignado: <strong>${botAsignado}</strong></p>`;
    resumenHTML += `<button onclick="abrirChat()">Ir al Chat</button>`;
    testSection.innerHTML = resumenHTML;
}

// ===========================
// ABRIR CHAT
// ===========================
function abrirChat() {
    mostrarSeccion('chat');
    const titulo = document.getElementById('chat-titulo');
    const mensaje = document.getElementById('chat-mensaje');
    titulo.textContent = `💬 Chat con ${botAsignado}`;
    mensaje.textContent = `Escribe cómo te sientes...`;

    document.getElementById('respuesta-bot').innerHTML = '';
    primerMensaje = true; // resetea el primer mensaje al abrir chat
}

// ===========================
// ENVIAR MENSAJES DEL USUARIO
// ===========================
const sendBtn = document.getElementById('sendBtn');
sendBtn.addEventListener('click', () => {
    const userInput = document.getElementById('usuario-mensaje');
    const msg = userInput.value.trim();
    if (!msg) return;

    const chatDiv = document.getElementById('respuesta-bot');
    chatDiv.innerHTML += `<p><strong>Tú:</strong> ${msg}</p>`;
    userInput.value = '';

    // Mensaje largo inicial solo la primera vez
    if(primerMensaje){
        const mensajesIniciales = {
            Zen: "Hola! Acabo de revisar tu test de ansiedad. Sé que puede ser abrumador a veces, pero recuerda que respiras profundo y que eres capaz de superar estos momentos. Cada pequeño paso que tomas es un avance hacia tu tranquilidad.",
            Aurora: "Hola! Vi tu test de depresión. A veces las cosas parecen pesadas, pero recuerda los momentos difíciles que ya superaste. Tienes la fuerza para continuar y cuidar de ti mismo/a. Respira, date tiempo y sé amable contigo.",
            Echo: "Hola! Tu test de autoestima muestra que es momento de recordarte lo valioso/a que eres. Todos tenemos dudas, pero tus capacidades y logros son reales. Cada día puedes fortalecer tu confianza y quererte más.",
            Eunoia: "Hola! Tu test sobre adicciones digitales indica que es buen momento para reflexionar sobre tus hábitos. Pequeños cambios diarios marcan la diferencia. Puedes encontrar actividades que te hagan sentir bien y recuperar control.",
            Ally: "Hola! Acabo de revisar tu test y veo que has pasado por momentos difíciles. Estoy aquí para ofrecer apoyo y recordarte que buscar ayuda profesional es importante. Tu bienestar es la prioridad y juntos podemos avanzar con pasos seguros."
        };
        chatDiv.innerHTML += `<p><strong>${botAsignado}:</strong> ${mensajesIniciales[botAsignado]}</p>`;
        primerMensaje = false;
        chatDiv.scrollTop = chatDiv.scrollHeight;
        return;
    }

    // Mensajes de aliento predeterminados posteriores
    const respuestas = {
        Zen: [
            "Recuerda respirar, darte un momento y confiar en tu fuerza interior.",
            "Aunque te sientas nervioso, cada paso que das hacia la calma cuenta.",
            "La ansiedad puede ser difícil, pero tú eres más fuerte que ella y cada día puedes mejorar."
        ],
        Aurora: [
            "Está bien sentirse triste, pero tu resiliencia es más grande de lo que piensas.",
            "Piensa en todo lo que ya has superado; esto también lo superarás.",
            "Cuidar de tu bienestar es clave, y tú puedes lograrlo paso a paso."
        ],
        Echo: [
            "Cada logro, por pequeño que sea, cuenta y fortalece tu autoestima.",
            "Recuerda tus capacidades y éxitos pasados; eres capaz de mucho más.",
            "Es normal dudar, pero con paciencia y cariño hacia ti mismo, crecerás cada día."
        ],
        Eunoia: [
            "Tomar control de tus hábitos es un gran logro; sigue avanzando un paso a la vez.",
            "Pequeños cambios diarios generan grandes resultados, confía en ti.",
            "Busca actividades que te hagan sentir bien y poco a poco encontrarás equilibrio."
        ],
        Ally: [
            "No estás solo/a; siempre es válido pedir ayuda profesional cuando lo necesites.",
            "Tus emociones son importantes y merece cuidarlas; respira y da pasos seguros.",
            "Recuerda que cada día es una nueva oportunidad para cuidar de ti y avanzar."
        ]
    };

    const respuestaBot = respuestas[botAsignado][Math.floor(Math.random() * respuestas[botAsignado].length)];
    chatDiv.innerHTML += `<p><strong>${botAsignado}:</strong> ${respuestaBot}</p>`;
    chatDiv.scrollTop = chatDiv.scrollHeight;
});
