// --- GESTIÓN DE INTERFAZ ---
const container = document.getElementById('mainContainer');
const loginPanel = document.getElementById('loginPanel');
const registerPanel = document.getElementById('registerPanel');
let isLoginView = true;

function toggleForms() {
    isLoginView = !isLoginView;

    // Para Desktop
    container.classList.toggle('active');

    // Para Mobile (ajuste manual de clases)
    if (window.innerWidth <= 768) {
        if (isLoginView) {
            loginPanel.classList.add('mobile-active');
            registerPanel.classList.remove('mobile-active');
        } else {
            loginPanel.classList.remove('mobile-active');
            registerPanel.classList.add('mobile-active');
        }
    }
}

// --- SISTEMA DE NOTIFICACIONES (TOAST) ---
function showToast(message, type = 'success') {
    const box = document.getElementById('toast-box');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerText = message;

    box.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// --- LÓGICA DE DATOS (LOCAL STORAGE) ---

// Función auxiliar para obtener usuarios
function getUsersDB() {
    return JSON.parse(localStorage.getItem('gamerUsers')) || [];
}

// 1. REGISTRO
document.getElementById('registerForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const surname = document.getElementById('regSurname').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const birthdate = document.getElementById('regDate').value;
    const username = document.getElementById('regUser').value.trim();
    const password = document.getElementById('regPass').value;

    const users = getUsersDB();

    // Validar duplicados
    const exists = users.find(u => u.email === email || u.username === username);
    if (exists) {
        showToast('El usuario o correo ya está registrado', 'error');
        return;
    }

    // Crear objeto usuario
    const newUser = {
        id: Date.now(), // ID único simple
        name,
        surname,
        email,
        birthdate,
        username,
        password // En una app real, esto debería estar encriptado
    };

    users.push(newUser);
    localStorage.setItem('gamerUsers', JSON.stringify(users));

    showToast('¡Registro exitoso! Ahora inicia sesión.');

    // Limpiar formulario y cambiar vista
    e.target.reset();
    toggleForms();
});

// 2. INICIO DE SESIÓN
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const inputUser = document.getElementById('loginUser').value.trim();
    const inputPass = document.getElementById('loginPass').value;

    const users = getUsersDB();

    // Buscar usuario por Usuario O Correo
    const validUser = users.find(u =>
        (u.username === inputUser || u.email === inputUser) && u.password === inputPass
    );

    if (validUser) {
        showToast(`¡Bienvenido de nuevo, ${validUser.username}!`, 'success');
        // Simular redirección o entrada al dashboard
        setTimeout(() => {
            document.body.innerHTML = `
                    <form action="EDUEROES/index.html">
                        <div style="text-align:center; color:#333;">
                            <h1 style="font-family:'Rajdhani'; font-size: 4rem; color:#ff6600;">BIENVENIDO</h1>
                            <h2>${validUser.name} ${validUser.surname}</h2>
                            <p>Has iniciado sesión correctamente.</p>
                            <button type="submit" style="margin-top:20px; padding:10px 20px; background:#ff6600; border:none; color:white; cursor:pointer;">Ir pagina principal</button>
                        </div>
                    </form>
                    `;
        }, 1500);
    } else {
        showToast('Credenciales incorrectas. Intenta de nuevo.', 'error');
    }
});