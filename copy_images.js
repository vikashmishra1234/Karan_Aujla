const fs = require('fs');
const path = require('path');

const files = [
    'aujla_hero_v2_1772536932247.png',
];

const src = 'C:/Users/ZonSource/.gemini/antigravity/brain/9c23435e-88de-4ef4-aafe-afcdcbe24550';
const dest = 'C:/Users/ZonSource/Desktop/react/public';

files.forEach(f => {
    try {
        fs.copyFileSync(path.join(src, f), path.join(dest, f));
        console.log('Copied:', f);
    } catch (e) {
        console.error('Error copying', f, e.message);
    }
});
