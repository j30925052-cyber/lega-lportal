// Load navbar and footer components
document.addEventListener('DOMContentLoaded', function() {
    loadComponent('navbar');
    loadComponent('footer');
});

function loadComponent(componentName) {
    const element = document.getElementById(componentName);
    if (element) {
        fetch(`components/${componentName}.html`)
            .then(response => response.text())
            .then(data => {
                element.innerHTML = data;
                // Re-attach event listeners if needed
                if (componentName === 'navbar') {
                    updateNavbarAuth();
                }
            })
            .catch(error => console.error(`Error loading ${componentName}:`, error));
    }
}

function updateNavbarAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const authSection = document.querySelector('.nav-auth');
    
    if (authSection && isLoggedIn === 'true') {
        const userRole = localStorage.getItem('userRole');
        const dashboardLink = userRole === 'admin' ? 'admin.html' : 'dashboard.html';
        
        authSection.innerHTML = `
            <a href="${dashboardLink}" class="btn-dashboard">Dashboard</a>
            <button onclick="logout()" class="btn-logout">Logout</button>
        `;
    }
}

// Make logout available globally
window.logout = function() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userData');
    window.location.href = 'index.html';
};