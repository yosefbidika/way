// ============ INITIALIZE STORAGE ============
function initializeStorage() {
    console.log('Initializing storage...');
    
    // Clear any existing session
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentAdmin');
    
    // Check if we need to create default data
    if (!localStorage.getItem('waimaUsers')) {
        console.log('Creating default users...');
        
        // ADMIN ACCOUNT - DIFFERENT PASSWORD
        const defaultUsers = [
            {
                id: 1,
                username: 'admin',
                password: 'WaimaAdmin2024!', // Strong password
                role: 'admin',
                name: 'Family Administrator',
                email: 'admin@waimafamily.com',
                created: '2024-01-01'
            },
            {
                id: 2,
                username: 'john',
                password: 'John123!', // User password
                role: 'user',
                name: 'John Waima',
                email: 'john@waimafamily.com',
                created: '2024-01-01'
            }
        ];
        
        localStorage.setItem('waimaUsers', JSON.stringify(defaultUsers));
        console.log('Default users created:', defaultUsers);
    }
    
    // Check if family data exists
    if (!localStorage.getItem('waimaFamilyData')) {
        console.log('Creating default family data...');
        
        const familyData = [
            {
                id: 1,
                userId: 2, // john's ID
                username: 'john',
                name: 'John Waima',
                age: 45,
                occupation: 'Engineer',
                children: 2,
                status: 'completed',
                submittedDate: '2024-01-15'
            }
        ];
        
        localStorage.setItem('waimaFamilyData', JSON.stringify(familyData));
    }
    
    console.log('Storage initialized successfully');
    console.log('Admin username: admin');
    console.log('Admin password: WaimaAdmin2024!');
}

// ============ ADMIN LOGIN ============
function handleAdminLogin(event) {
    event.preventDefault();
    console.log('Admin login attempt...');
    
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value;
    
    console.log('Entered:', { username, password });
    
    // Get all users
    const users = JSON.parse(localStorage.getItem('waimaUsers') || '[]');
    console.log('All users in storage:', users);
    
    // Find admin - FIXED: Look for admin role specifically
    const admin = users.find(user => 
        user.username === username && 
        user.password === password && 
        user.role === 'admin'
    );
    
    console.log('Admin found:', admin);
    
    if (admin) {
        // Login successful
        console.log('Admin login successful!');
        
        // Store admin session (remove password for security)
        const { password: _, ...safeAdmin } = admin;
        localStorage.setItem('currentAdmin', JSON.stringify(safeAdmin));
        
        // Show success message
        const submitBtn = document.querySelector('#adminLoginForm button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Login Successful!';
        submitBtn.style.background = 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)';
        submitBtn.disabled = true;
        
        // Redirect after 1 second
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1000);
        
    } else {
        // Login failed
        console.log('Admin login failed');
        
        // Show error
        const submitBtn = document.querySelector('#adminLoginForm button[type="submit"]');
        const originalHTML = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-times"></i> Invalid Credentials';
        submitBtn.style.background = 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalHTML;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            
            alert('Invalid admin credentials!\n\nTry:\nUsername: admin\nPassword: WaimaAdmin2024!');
        }, 2000);
    }
}

// ============ USER LOGIN ============
function handleUserLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    const users = JSON.parse(localStorage.getItem('waimaUsers') || '[]');
    const user = users.find(u => u.username === username && u.password === password && u.role === 'user');
    
    if (user) {
        const { password: _, ...safeUser } = user;
        localStorage.setItem('currentUser', JSON.stringify(safeUser));
        window.location.href = 'user-dashboard.html';
    } else {
        alert('Invalid username or password!\n\nTry:\nUsername: john\nPassword: John123!');
    }
}

// ============ REGISTRATION ============
function handleUserRegistration(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    // Basic validation
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('waimaUsers') || '[]');
    
    // Check if username exists
    if (users.some(u => u.username === username)) {
        alert('Username already exists!');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        username: username,
        password: password,
        role: 'user',
        name: `${firstName} ${lastName}`,
        email: email,
        phone: phone,
        created: new Date().toISOString().split('T')[0]
    };
    
    users.push(newUser);
    localStorage.setItem('waimaUsers', JSON.stringify(users));
    
    alert('Registration successful! You can now login.');
    window.location.href = 'user-login.html';
}

// ============ PAGE LOAD ============
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded, initializing...');
    
    // Initialize storage on every page
    initializeStorage();
    
    // Setup admin login form
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        console.log('Setting up admin login form...');
        adminLoginForm.addEventListener('submit', handleAdminLogin);
        
        // Add debug info to page
        const debugInfo = document.createElement('div');
        debugInfo.style.cssText = 'position: fixed; bottom: 10px; right: 10px; background: #f0f0f0; padding: 10px; border-radius: 5px; font-size: 12px; z-index: 1000;';
        debugInfo.innerHTML = 'Admin: admin / WaimaAdmin2024!';
        document.body.appendChild(debugInfo);
    }
    
    // Setup user login form
    const userLoginForm = document.getElementById('userLoginForm');
    if (userLoginForm) {
        userLoginForm.addEventListener('submit', handleUserLogin);
    }
    
    // Setup registration form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleUserRegistration);
    }
    
    // Load dashboard if needed
    if (document.querySelector('.user-dashboard')) {
        loadUserDashboard();
    }
});

// ============ UTILITY FUNCTIONS ============
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling?.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        if (icon) icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        if (icon) icon.className = 'fas fa-eye';
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentAdmin');
    window.location.href = 'index.html';
}

// For debugging: Display credentials on page
function showCredentials() {
    const users = JSON.parse(localStorage.getItem('waimaUsers') || '[]');
    console.log('Current users:', users);
    
    let msg = 'Current Users:\n\n';
    users.forEach(user => {
        msg += `${user.role.toUpperCase()}: ${user.username} / ${user.password}\n`;
    });
    
    alert(msg);
}

// Add a shortcut to show credentials (Ctrl+Shift+L)
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.shiftKey && e.key === 'L') {
        showCredentials();
    }
});