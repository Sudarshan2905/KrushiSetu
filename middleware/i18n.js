const fs = require('fs');
const path = require('path');

module.exports = (req, res, next) => {
    // Selected language from session OR default English
    const lang = req.session.language || 'en';

    // Load the correct JSON file
    const filePath = path.join(__dirname, '..', 'locales', `${lang}.json`);
    const rawData = fs.readFileSync(filePath, 'utf8');
    const translations = JSON.parse(rawData);

    // Make translation function available in all EJS files
    res.locals.__ = (key) => {
        const parts = key.split('.');
        let current = translations;
        for (let p of parts) {
            if (current[p] === undefined) return key; // key not found
            current = current[p];
        }
        return current;
    };

    // Pass current language to EJS (for active button)
    res.locals.currentLang = lang;

    next();
};
