// js/auth.js

// Validar si ya hay sesión, redirigir al dashboard
if (localStorage.getItem('currentUser')) {
    window.location.href = 'dashboard.html';
}

const DB = {
    getUsers: () => JSON.parse(localStorage.getItem('selenium_users')) || [],
    addUser: (user) => {
        const users = DB.getUsers();
        if(users.find(u => u.username === user.username)) return false;
        users.push(user);
        localStorage.setItem('selenium_users', JSON.stringify(users));
        return true;
    },
    validateUser: (username, password) => {
        const users = DB.getUsers();
        if(username === 'test' && password === 'test') return true;
        return users.find(u => u.username === username && u.password === password);
    }
};

const loginBox = document.getElementById('login-box');
const registerBox = document.getElementById('register-box');
const linkToRegister = document.getElementById('link-to-register');
const linkToLogin = document.getElementById('link-to-login');
const formLogin = document.getElementById('form-login');
const formRegister = document.getElementById('form-register');

// Toggles
linkToRegister.addEventListener('click', () => {
    loginBox.classList.add('hidden');
    registerBox.classList.remove('hidden');
});

linkToLogin.addEventListener('click', () => {
    registerBox.classList.add('hidden');
    loginBox.classList.remove('hidden');
});

// Login
formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    if (DB.validateUser(username, password)) {
        localStorage.setItem('currentUser', username);
        window.location.href = 'dashboard.html'; // Navegación real
    } else {
        alert('Credenciales inválidas');
    }
});

// Registro
formRegister.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;

    if (DB.addUser({ username, password })) {
        alert('Registro exitoso. Por favor inicia sesión.');
        linkToLogin.click();
    } else {
        alert('El usuario ya existe.');
    }
});