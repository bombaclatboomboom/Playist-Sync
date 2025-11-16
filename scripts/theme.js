// scripts/theme.js

export function getSeason() {
    const month = new Date().getMonth(); // 0 for Jan, 11 for Dec
    
    if ([11, 0, 1].includes(month)) return { name: 'winter', query: 'Winter Cozy Chill' };
    if ([2, 3, 4].includes(month)) return { name: 'spring', query: 'Spring Fresh Happy' };
    if ([5, 6, 7].includes(month)) return { name: 'summer', query: 'Summer Party Hits' };
    return { name: 'winter', query: 'Autumn Moody Folk' };
}

export function applyTheme(themeName) {
    // We will make the other themes later in the CSS. For now, winter works.
    if (themeName === 'winter') {
        document.body.className = 'winter-theme';
    } else {
        // Default theme for other seasons
        document.body.className = ''; 
    }
}

