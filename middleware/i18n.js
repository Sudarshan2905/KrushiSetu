const fs = require('fs');
const path = require('path');

module.exports = (req, res, next) => {

    const lang = req.session.language;

    let translations = {};

    if (lang) {
        try {
            const filePath = path.join(__dirname, '..', 'locales', `${lang}.json`);
            const rawData = fs.readFileSync(filePath, 'utf8');
            translations = JSON.parse(rawData);
        } catch (err) {
            console.error("Translation error:", err);
        }
    }

    // ✅ ALWAYS define __
    res.locals.__ = (key) => {
        const parts = key.split('.');
        let current = translations;

        for (let p of parts) {
            if (!current || current[p] === undefined) return key;
            current = current[p];
        }

        return current;
    };

    res.locals.currentLang = lang || null;

    next();
};