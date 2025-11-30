const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = 'results.json';

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// API لحفظ النتيجة
app.post('/api/save-result', (req, res) => {
    const newResult = req.body;

    // إضافة طابع زمني
    newResult.date = new Date().toISOString();

    // قراءة الملف الحالي
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        let results = [];
        if (!err && data) {
            try {
                results = JSON.parse(data);
            } catch (e) {
                console.log("ملف البيانات فارغ أو تالف، سيتم إنشاء جديد.");
            }
        }

        // إضافة النتيجة الجديدة
        results.push(newResult);

        // حفظ الملف
        fs.writeFile(DATA_FILE, JSON.stringify(results, null, 2), (err) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    error: 'Error saving data'
                });
            }
            res.json({
                success: true,
                message: 'Result saved successfully',
                data: newResult
            });
        });
    });
});

// API لجلب النتائج للداشبورد
app.get('/api/results', (req, res) => {
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        if (err) return res.json([]);
        try {
            res.json(JSON.parse(data));
        } catch (e) {
            res.json([]);
        }
    });
});

// API لجلب جميع المستخدمين (للأدمن)
app.get('/api/users', (req, res) => {
    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        if (err) {
            return res.json({ success: false, error: 'No data found' });
        }
        try {
            const results = JSON.parse(data);
            res.json({
                success: true,
                users: results,
                total: results.length
            });
        } catch (e) {
            res.json({ success: false, error: 'Error reading data' });
        }
    });
});

// API لجلب نتائج مستخدم معين
app.get('/api/user-results', (req, res) => {
    const { email } = req.query;

    if (!email) {
        return res.status(400).json({
            success: false,
            error: 'Email is required'
        });
    }

    fs.readFile(DATA_FILE, 'utf8', (err, data) => {
        if (err) {
            return res.json({ success: false, error: 'No data found' });
        }
        try {
            const allResults = JSON.parse(data);
            const userResults = allResults.filter(r => r.email === email);

            if (userResults.length === 0) {
                return res.json({
                    success: false,
                    error: 'No results found for this email'
                });
            }

            res.json({
                success: true,
                results: userResults,
                user: {
                    name: userResults[0].name,
                    email: userResults[0].email,
                    phone: userResults[0].phone
                },
                total: userResults.length
            });
        } catch (e) {
            res.json({ success: false, error: 'Error reading data' });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});