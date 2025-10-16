document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.login-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Obtener los valores del formulario
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        // Validación simple
        if (!email || !password) {
            alert('Por favor, completa todos los campos.');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                // Si el backend devuelve un token
                if (data.token) {
                    localStorage.setItem('authToken', data.token);
                    alert('Inicio de sesión exitoso');
                    // Redirigir a otra página si es necesario
                    window.location.href = '/dashboard.html'; // cambia esta ruta según tu proyecto
                } else {
                    alert('Inicio de sesión exitoso, pero no se recibió token');
                }
            } else {
                // Mostrar el mensaje de error que devuelve el backend
                alert(data.message || 'Error al iniciar sesión');
            }
        } catch (error) {
            console.error('Error al conectarse al backend:', error);
            alert('No se pudo conectar al servidor. Intenta más tarde.');
        }
    });
});
