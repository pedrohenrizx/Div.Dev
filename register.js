document.getElementById('register-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;
    
    if(username === '' || password === '') {
        document.getElementById('registration-error').innerText = 'Por favor, preencha todos os campos.';
        document.getElementById('registration-error').classList.remove('hidden');
        return;
    }
    // Registro fictício
    alert('Cadastro realizado com sucesso!');
    window.location.href = 'login.html'; // Redireciona para a página de login
});