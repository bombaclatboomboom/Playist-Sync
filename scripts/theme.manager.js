// In a file like scripts/theme-manager.js
function applyTheme(themeName) {
    document.body.classList.remove('winter-theme', 'summer-theme'); // Remove any existing theme
    document.body.classList.add(themeName);
    localStorage.setItem('selectedTheme', themeName); // Save user's choice
}

// On app startup, check if a theme was saved
const savedTheme = localStorage.getItem('selectedTheme');
if (savedTheme) {
    applyTheme(savedTheme);
} else {
    applyTheme('summer-theme'); // Default theme
}