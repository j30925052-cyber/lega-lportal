// Role-based access control
document.addEventListener('DOMContentLoaded', function() {
    const userRole = localStorage.getItem('userRole');
    const currentPage = window.location.pathname.split('/').pop();
    
    // Redirect if accessing admin page without admin role
    if (currentPage === 'admin.html' && userRole !== 'admin') {
        alert('Access denied. Admin privileges required.');
        window.location.href = 'dashboard.html';
    }
    
    // Update UI based on role
    updateUIForRole(userRole);
});

function updateUIForRole(role) {
    const adminElements = document.querySelectorAll('.admin-only');
    const userElements = document.querySelectorAll('.user-only');
    
    if (role === 'admin') {
        adminElements.forEach(el => el.style.display = 'block');
        userElements.forEach(el => el.style.display = 'none');
    } else if (role === 'user') {
        adminElements.forEach(el => el.style.display = 'none');
        userElements.forEach(el => el.style.display = 'block');
    }
}

// Function to check if user has permission for specific action
function hasPermission(action) {
    const role = localStorage.getItem('userRole');
    const permissions = {
        'admin': ['view_all_users', 'delete_cases', 'manage_content', 'view_reports'],
        'user': ['view_own_cases', 'track_progress', 'chat_with_bot']
    };
    
    return permissions[role]?.includes(action) || false;
}