document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if(username === '' || password === '') {
        document.getElementById('login-error').innerText = 'Por favor, preencha todos os campos.';
        document.getElementById('login-error').classList.remove('hidden');
        return;
    }
    // Cadastro e autenticação fictícia
    if(username === 'user' && password === 'pass') {
        alert('Login realizado com sucesso!');
        window.location.href = 'index.html'; // Redireciona para o simulador
    } else {
        document.getElementById('login-error').innerText = 'Usuário ou senha incorretos.';
        document.getElementById('login-error').classList.remove('hidden');
    }
});