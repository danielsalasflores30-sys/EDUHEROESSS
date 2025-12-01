// --- Elementos del DOM ---
const qnumEl = document.getElementById('qnum');
const questionText = document.getElementById('question-text');
const answersDiv = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('btn-next');
const quizContainer = document.getElementById('quiz');
const finalResultContainer = document.getElementById('final-result');

// --- Preguntas (Solo nivel principiante) ---
const questions = [
    { q: "¿Qué es una contraseña segura?", options:["Tu nombre","123456","Combinación de letras, números y símbolos","Fecha de nacimiento"], correct:2 },
    { q: "¿Qué debes hacer si recibes un correo sospechoso?", options:["Abrirlo","Ignorarlo","Compartirlo","Responderlo"], correct:1 },
    { q: "¿Qué es un antivirus?", options:["Un virus","Un programa de protección","Una app de redes","Un juego"], correct:1 },
    { q: "¿Qué es el phishing?", options:["Robo de información","Deporte","Un antivirus","Un sitio web"], correct:0 },
    { q: "¿Qué datos no debes compartir?", options:["Nombre","Contraseña","Color favorito","Edad"], correct:1 },
    { q: "¿Qué hacer antes de descargar una app?", options:["Nada","Verificar fuente","Descargar todo","Ignorar reseñas"], correct:1 },
    { q: "¿Qué es la ingeniería social?", options:["Un método de manipulación","Un software","Una red social","Un juego"], correct:0 },
    { q: "¿Qué significa actualizar el software?", options:["Eliminarlo","Ignorarlo","Mejorarlo","Hacer copia"], correct:2 },
    { q: "¿Qué hacer si pierdes tu celular?", options:["No pasa nada","Buscarlo con apps","Ignorarlo","Llorar"], correct:1 },
    { q: "¿Qué simboliza el candado en una web?", options:["Inseguridad","Seguridad","Publicidad","Virus"], correct:1 },
    { q: "¿Qué es una red Wi-Fi pública?", options:["Segura siempre","Puede ser insegura","Privada","De pago"], correct:1 },
    { q: "¿Qué es malware?", options:["Software malicioso","Antivirus","Aplicación segura","Nada"], correct:0 },
    { q: "¿Qué debes hacer con tus contraseñas?", options:["Compartirlas","Anotarlas en público","Mantenerlas privadas","Contarlas"], correct:2 },
    { q: "¿Qué es un hacker ético?", options:["Criminal","Persona que mejora seguridad","Policía","Jugador"], correct:1 },
    { q: "¿Qué hacer al usar una PC ajena?", options:["Guardar contraseña","No cerrar sesión","Cerrar sesión","Dejar todo igual"], correct:2 },
    { q: "¿Qué usar para guardar contraseñas?", options:["Papel","Gestor seguro","Nube pública","Chat"], correct:1 },
    { q: "¿Qué debes evitar en redes sociales?", options:["Publicar ubicación","Usar privacidad","Bloquear extraños","Nada"], correct:0 },
    { q: "¿Qué es una copia de seguridad?", options:["Eliminar archivos","Guardar duplicado","Nada","Compartir info"], correct:1 },
    { q: "¿Qué debes hacer ante un virus?", options:["Ignorarlo","Formatear","Usar antivirus","Apagar PC"], correct:2 },
    { q: "¿Qué es un firewall?", options:["Protección","Virus","Juego","Correo"], correct:0 }
];

// --- Estado del Juego ---
let questionIndex = 0;
let scoreTotal = 0;
let answered = false;

// --- Lógica del Juego ---

function showQuestion() {
    answered = false;
    feedbackEl.classList.add('hidden');
    nextBtn.classList.add('hidden');
    
    const q = questions[questionIndex];
    questionText.textContent = q.q;
    qnumEl.textContent = (questionIndex + 1);

    answersDiv.innerHTML = '';
    
    const optionsWithIndices = q.options.map((option, index) => ({ text: option, originalIndex: index }));
    // Barajar opciones
    for (let i = optionsWithIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [optionsWithIndices[i], optionsWithIndices[j]] = [optionsWithIndices[j], optionsWithIndices[i]];
    }

    optionsWithIndices.forEach(opt => {
        const b = document.createElement('button');
        b.textContent = opt.text;
        b.dataset.index = opt.originalIndex;
        b.addEventListener('click', () => selectAnswer(opt.originalIndex));
        answersDiv.appendChild(b);
    });
}

function selectAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    const q = questions[questionIndex];
    const isCorrect = selectedIndex === q.correct;

    if (isCorrect) {
        scoreTotal++;
        feedbackEl.textContent = '✅ ¡Correcto!';
    } else {
        feedbackEl.textContent = `❌ Incorrecto. La respuesta era: "${q.options[q.correct]}"`;
    }
    
    // Resaltar visualmente las respuestas
    const buttons = answersDiv.querySelectorAll('button');
    buttons.forEach(b => {
        b.disabled = true;
        const originalIndex = parseInt(b.dataset.index);
        if (originalIndex === q.correct) {
            b.classList.add('correct');
        } else if (originalIndex === selectedIndex) {
            b.classList.add('incorrect');
        }
    });

    feedbackEl.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
}

function handleNext() {
    questionIndex++;
    if (questionIndex < questions.length) {
        showQuestion();
    } else {
        showFinalResult();
    }
}

function showFinalResult() {
    quizContainer.classList.add('hidden');
    finalResultContainer.classList.remove('hidden');
    
    let message = '';
    if (scoreTotal >= 15) {
        message = '¡Excelente trabajo!';
    } else if (scoreTotal >= 8) {
        message = '¡Bien hecho, sigue aprendiendo!';
    } else {
        message = 'Puedes mejorar, ¡sigue practicando!';
    }

    finalResultContainer.innerHTML = `
        <h2>Juego Terminado</h2>
        <p>Tu puntuación final es:</p>
        <p><strong>${scoreTotal} / ${questions.length}</strong></p>
        <p>${message}</p>
    `;
}

// --- Eventos ---
nextBtn.addEventListener('click', handleNext);

// --- Iniciar el juego ---
showQuestion();