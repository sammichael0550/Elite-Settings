// DOM Elements
const navItems = document.querySelectorAll('.nav-item');
const settingsSections = document.querySelectorAll('.settings-section');
const currentProfileImage = document.getElementById('currentProfileImage');
const profileImage = document.getElementById('profileImage');
const imageUpload = document.getElementById('imageUpload');
const removePictureBtn = document.getElementById('removePicture');
const newUsernameInput = document.getElementById('newUsername');
const currentUsername = document.getElementById('currentUsername');
const currentUsernameSidebar = document.getElementById('currentUsernameSidebar');
const displayNameInput = document.getElementById('displayName');
const currentDisplayName = document.getElementById('currentDisplayName');
const usernameStatus = document.getElementById('usernameStatus');
const saveAllBtn = document.getElementById('saveAll');
const resetAllBtn = document.getElementById('resetAll');

// Default profile image URL
const defaultProfileImage = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80';

// Navigation between sections
navItems.forEach(item => {
    item.addEventListener('click', () => {
        const sectionId = item.getAttribute('data-section');
        
        // Update active nav item
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Show corresponding section
        settingsSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === sectionId) {
                section.classList.add('active');
            }
        });
    });
});

// Profile Picture Upload
imageUpload.addEventListener('change', function(event) {
    const file = event.target.files[0];
    
    if (file) {
        // Validate file type
        if (!file.type.match('image.*')) {
            showError('Please select an image file (JPEG, PNG, etc.)');
            return;
        }
        
        // Validate file size (5MB max)
        if (file.size > 5 * 1024 * 1024) {
            showError('File size exceeds 5MB limit');
            return;
        }
        
        const reader = new FileReader();
        
        reader.onload = function(e) {
            profileImage.src = e.target.result;
            currentProfileImage.src = e.target.result;
            showSuccess('Profile picture updated successfully!');
        };
        
        reader.readAsDataURL(file);
    }
});

// Remove Profile Picture
removePictureBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to remove your profile picture?')) {
        profileImage.src = defaultProfileImage;
        currentProfileImage.src = defaultProfileImage;
        imageUpload.value = '';
        showSuccess('Profile picture removed successfully!');
    }
});

// Username Validation
newUsernameInput.addEventListener('input', function() {
    const username = newUsernameInput.value.trim();
    
    if (username.length === 0) {
        usernameStatus.textContent = "Enter a username";
        usernameStatus.style.color = "#666";
        return;
    }
    
    if (username.length < 3) {
        usernameStatus.textContent = "❌ Too short (min 3 characters)";
        usernameStatus.style.color = "#c53030";
        return;
    }
    
    if (username.length > 20) {
        usernameStatus.textContent = "❌ Too long (max 20 characters)";
        usernameStatus.style.color = "#c53030";
        return;
    }
    
    if (!/^[a-zA-Z0-9._]+$/.test(username)) {
        usernameStatus.textContent = "❌ Only letters, numbers, . and _ allowed";
        usernameStatus.style.color = "#c53030";
        return;
    }
    
    // Simulate checking if username is available
    setTimeout(() => {
        // In a real app, this would check against a database
        const takenUsernames = ['admin', 'test', 'user123', 'john_doe'];
        
        if (takenUsernames.includes(username.toLowerCase())) {
            usernameStatus.textContent = "❌ Username is already taken";
            usernameStatus.style.color = "#c53030";
        } else {
            usernameStatus.textContent = "✓ Available";
            usernameStatus.style.color = "#0d6832";
        }
    }, 300);
});

// Update Display Name in Sidebar
displayNameInput.addEventListener('input', function() {
    const displayName = displayNameInput.value.trim();
    if (displayName.length > 0) {
        currentDisplayName.textContent = displayName;
    }
});

// Password Strength Indicator
const newPasswordInput = document.getElementById('newPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');
const passwordStrength = document.getElementById('passwordStrength');
const passwordStrengthText = document.getElementById('passwordStrengthText');
const passwordMatch = document.getElementById('passwordMatch');

newPasswordInput.addEventListener('input', function() {
    const password = newPasswordInput.value;
    let strength = 0;
    let text = '';
    let color = '#e74c3c';
    
    // Check password strength
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    // Update strength indicator
    if (strength === 0) {
        text = 'Very Weak';
        color = '#e74c3c';
    } else if (strength === 1) {
        text = 'Weak';
        color = '#e67e22';
    } else if (strength === 2) {
        text = 'Fair';
        color = '#f1c40f';
    } else if (strength === 3) {
        text = 'Good';
        color = '#2ecc71';
    } else {
        text = 'Strong';
        color = '#27ae60';
    }
    
    passwordStrength.style.width = (strength * 25) + '%';
    passwordStrength.style.backgroundColor = color;
    passwordStrengthText.textContent = text;
    passwordStrengthText.style.color = color;
});

// Password Match Validation
confirmPasswordInput.addEventListener('input', function() {
    const password = newPasswordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (confirmPassword.length === 0) {
        passwordMatch.textContent = '';
        passwordMatch.style.color = '#666';
    } else if (password === confirmPassword) {
        passwordMatch.textContent = '✓ Passwords match';
        passwordMatch.style.color = '#27ae60';
    } else {
        passwordMatch.textContent = '✗ Passwords do not match';
        passwordMatch.style.color = '#e74c3c';
    }
});

// Toggle Password Visibility
const togglePasswordPrivacy = document.getElementById('togglePasswordPrivacy');
const passwordPrivacy = document.getElementById('passwordPrivacy');

togglePasswordPrivacy.addEventListener('click', function() {
    const type = passwordPrivacy.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordPrivacy.setAttribute('type', type);
    
    // Toggle eye icon
    togglePasswordPrivacy.innerHTML = type === 'password' ? 
        '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
});

// Two-Factor Authentication Toggle
const twoFactorAuth = document.getElementById('twoFactorAuth');
const twoFactorSettings = document.getElementById('twoFactorSettings');
const twoFactorMethods = document.querySelectorAll('input[name="twoFactorMethod"]');

twoFactorAuth.addEventListener('change', function() {
    if (this.checked) {
        twoFactorSettings.style.display = 'block';
    } else {
        twoFactorSettings.style.display = 'none';
    }
});

// Show/Hide Two-Factor Method Settings
twoFactorMethods.forEach(method => {
    method.addEventListener('change', function() {
        const methodId = this.value;
        
        // Hide all method settings
        document.querySelectorAll('.two-factor-method').forEach(div => {
            div.style.display = 'none';
        });
        
        // Show selected method settings
        document.getElementById(methodId + '2fa').style.display = 'block';
    });
});

// Quiet Hours Toggle
const quietHours = document.getElementById('quietHours');
const quietHoursSettings = document.getElementById('quietHoursSettings');

quietHours.addEventListener('change', function() {
    if (this.checked) {
        quietHoursSettings.style.display = 'block';
    } else {
        quietHoursSettings.style.display = 'none';
    }
});

// Restricted Mode Toggle
const restrictedMode = document.getElementById('restrictedMode');
const restrictedSettings = document.getElementById('restrictedSettings');

restrictedMode.addEventListener('change', function() {
    if (this.checked) {
        restrictedSettings.style.display = 'block';
    } else {
        restrictedSettings.style.display = 'none';
    }
});

// Age Restriction Bypass Toggle
const ageRestrictionBypass = document.getElementById('ageRestrictionBypass');
const bypassSettings = document.getElementById('bypassSettings');

ageRestrictionBypass.addEventListener('change', function() {
    if (this.checked) {
        bypassSettings.style.display = 'block';
    } else {
        bypassSettings.style.display = 'none';
    }
});

// Parental Controls Toggle
const parentalControls = document.getElementById('parentalControls');
const parentalSettings = document.getElementById('parentalSettings');

parentalControls.addEventListener('change', function() {
    if (this.checked) {
        parentalSettings.style.display = 'block';
    } else {
        parentalSettings.style.display = 'none';
    }
});

// Save All Changes Button
saveAllBtn.addEventListener('click', function() {
    // In a real application, this would collect all settings and send to server
    showSuccess('All settings saved successfully!');
});

// Reset All Button
resetAllBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to reset all settings to default? This cannot be undone.')) {
        // Reset all form elements to default
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = checkbox.defaultChecked;
        });
        
        document.querySelectorAll('select').forEach(select => {
            select.value = select.options[0].value;
        });
        
        document.querySelectorAll('input[type="text"], input[type="password"], textarea').forEach(input => {
            input.value = input.defaultValue || '';
        });
        
        // Reset profile picture
        profileImage.src = defaultProfileImage;
        currentProfileImage.src = defaultProfileImage;
        
        showSuccess('All settings have been reset to default values!');
    }
});

// Save buttons for each section
document.querySelectorAll('button[data-section]').forEach(button => {
    button.addEventListener('click', function() {
        const section = this.getAttribute('data-section');
        
        // Validate and save based on section
        switch(section) {
            case 'general':
                saveGeneralSettings();
                break;
            case 'privacy':
                savePrivacySettings();
                break;
            case 'notifications':
                saveNotificationSettings();
                break;
            case 'restricted':
                saveRestrictedSettings();
                break;
        }
    });
});

// Save General Settings
function saveGeneralSettings() {
    // In a real app, this would send data to server
    showSuccess('General settings saved successfully!');
}

// Save Privacy Settings
function savePrivacySettings() {
    const newUsername = newUsernameInput.value.trim();
    const displayName = displayNameInput.value.trim();
    
    // Validate username if provided
    if (newUsername) {
        if (newUsername.length < 3 || newUsername.length > 20) {
            showError('Username must be between 3 and 20 characters');
            return;
        }
        
        if (!/^[a-zA-Z0-9._]+$/.test(newUsername)) {
            showError('Username can only contain letters, numbers, periods, and underscores');
            return;
        }
        
        // Update current username display
        currentUsername.textContent = newUsername;
        currentUsernameSidebar.textContent = '@' + newUsername;
        newUsernameInput.value = '';
        usernameStatus.textContent = "✓ Available";
        usernameStatus.style.color = "#666";
    }
    
    // Validate display name
    if (displayName.length === 0) {
        showError('Display name cannot be empty');
        return;
    }
    
    if (displayName.length > 50) {
        showError('Display name cannot exceed 50 characters');
        return;
    }
    
    showSuccess('Privacy settings saved successfully!');
}

// Save Notification Settings
function saveNotificationSettings() {
    showSuccess('Notification settings saved successfully!');
}

// Save Restricted Mode Settings
function saveRestrictedSettings() {
    showSuccess('Restricted mode settings saved successfully!');
}

// Change Password Button
document.getElementById('changePassword').addEventListener('click', function() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = newPasswordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (!currentPassword) {
        showError('Please enter your current password');
        return;
    }
    
    if (!newPassword) {
        showError('Please enter a new password');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showError('New passwords do not match');
        return;
    }
    
    if (newPassword.length < 8) {
        showError('New password must be at least 8 characters long');
        return;
    }
    
    // In a real app, this would validate current password and update to new one
    showSuccess('Password changed successfully!');
    
    // Clear password fields
    document.getElementById('currentPassword').value = '';
    newPasswordInput.value = '';
    confirmPasswordInput.value = '';
});

// Log Out All Sessions Button
document.getElementById('logoutAll').addEventListener('click', function() {
    if (confirm('Are you sure you want to log out of all sessions? You will need to log in again on all devices.')) {
        // In a real app, this would invalidate all sessions
        showSuccess('Logged out of all sessions successfully!');
    }
});

// Enable 2FA Button
document.getElementById('enable2FA').addEventListener('click', function() {
    const verificationCode = document.getElementById('verificationCode').value;
    
    if (!verificationCode || verificationCode.length !== 6) {
        showError('Please enter a valid 6-digit verification code');
        return;
    }
    
    // In a real app, this would verify the code and enable 2FA
    showSuccess('Two-factor authentication enabled successfully!');
});

// Show Success Message
function showSuccess(message) {
    const successMessage = document.getElementById('successMessage');
    const successText = document.getElementById('successText');
    const errorMessage = document.getElementById('errorMessage');
    
    successText.textContent = message;
    successMessage.style.display = 'flex';
    errorMessage.style.display = 'none';
    
    // Hide message after 5 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
}

// Show Error Message
function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    const successMessage = document.getElementById('successMessage');
    
    errorText.textContent = message;
    errorMessage.style.display = 'flex';
    successMessage.style.display = 'none';
    
    // Hide message after 5 seconds
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Show the general section by default
    document.getElementById('general').classList.add('active');
});