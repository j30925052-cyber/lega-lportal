// Authentication logic
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Mock authentication - replace with actual API call
            if (email && password) {
                // Check if admin (simple mock logic)
                if (email === 'admin@legalaid.com' && password === 'admin123') {
                    localStorage.setItem('userRole', 'admin');
                    localStorage.setItem('isLoggedIn', 'true');
                    window.location.href = 'admin.html';
                } else {
                    localStorage.setItem('userRole', 'user');
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userEmail', email);
                    window.location.href = 'dashboard.html';
                }
            } else {
                alert('Please enter valid credentials');
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            // Store user data (mock)
            const userData = {
                fullname: document.getElementById('fullname').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value
            };
            
            localStorage.setItem('userData', JSON.stringify(userData));
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userRole', 'user');
            
            alert('Registration successful!');
            window.location.href = 'dashboard.html';
        });
    }
    
    // Check auth status on protected pages
    checkAuthStatus();
});

function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const protectedPages = ['dashboard.html', 'admin.html', 'chatbot.html', 'tracker.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !isLoggedIn) {
        window.location.href = 'login.html';
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userData');
    window.location.href = 'index.html';
}