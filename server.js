const express = require('express');
const multer = require('multer');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;

// Ensure data directories exist
const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// JSON database helper functions
const getDbPath = (name) => path.join(DATA_DIR, `${name}.json`);
const readDb = (name) => {
    const file = getDbPath(name);
    if (!fs.existsSync(file)) return [];
    try {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (e) {
        return [];
    }
};
const writeDb = (name, data) => {
    fs.writeFileSync(getDbPath(name), JSON.stringify(data, null, 2), 'utf8');
};

// Initialize default data if empty
if (!fs.existsSync(getDbPath('registrations'))) writeDb('registrations', []);
if (!fs.existsSync(getDbPath('enquiries'))) writeDb('enquiries', []);
if (!fs.existsSync(getDbPath('fixtures'))) writeDb('fixtures', [
    { id: 1, title: 'U-14 Grassroots League vs Mohun Bagan Academy', date: '2026-12-15', location: 'Sodepur Ground', status: 'Upcoming' },
    { id: 2, title: 'Youth District Cup Final vs Kalyani XI', date: '2026-12-22', location: 'Kalyani Stadium', status: 'Upcoming' },
    { id: 3, title: 'Friendly Match vs Barasat Sporting', date: '2026-11-28', location: 'Sodepur Ground', status: 'Won 3-1' }
]);
if (!fs.existsSync(getDbPath('news'))) writeDb('news', [
    { id: 1, title: 'Winter Youth Trial Camp Announced', date: '2026-12-01', content: 'Registrations are now open for boys aged 6-18 at Sodepur and Kalyani centres.' },
    { id: 2, title: 'Head Coach Prasanta Singha Conducts Masterclass', date: '2026-11-20', content: 'AFC licensed coaching sessions focus on possession-based tactical buildup.' }
]);
if (!fs.existsSync(getDbPath('gallery'))) writeDb('gallery', [
    { id: 1, title: 'Grassroots Training Session', category: 'Grassroots Training', url: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'Tactical Drills at Sodepur', category: 'Tactical Training', url: 'https://images.unsplash.com/photo-1526232761682-d26e03ac5fc8?auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: 'Match Day Action', category: 'Match Moments', url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80' },
    { id: 4, title: 'Physical Conditioning', category: 'Youth Development', url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80' }
]);

// Admin credentials setup (default admin / karbala2026)
const ADMIN_CRED_PATH = path.join(DATA_DIR, 'admin.json');
if (!fs.existsSync(ADMIN_CRED_PATH)) {
    const hash = bcrypt.hashSync('karbala2026', 10);
    fs.writeFileSync(ADMIN_CRED_PATH, JSON.stringify({ username: 'admin', passwordHash: hash }, null, 2));
}

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOADS_DIR),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage: storage, limits: { fileSize: 5 * 1024 * 1024 } });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'karbala-football-academy-secret-2026',
    resave: false,
    saveUninitialized: false
}));

// Auth middleware
const requireAuth = (req, res, next) => {
    if (req.session && req.session.isAdmin) {
        return next();
    }
    res.status(401).json({ error: 'Unauthorized. Please login.' });
};

// --- API ROUTES ---

// Submit Registration / Trial Form
app.post('/api/register', upload.fields([{ name: 'photo', maxCount: 1 }, { name: 'birthCert', maxCount: 1 }]), (req, res) => {
    try {
        const registrations = readDb('registrations');
        const refNo = 'KFA-' + Math.floor(100000 + Math.random() * 900000);

        const newReg = {
            id: Date.now().toString(),
            refNo,
            playerName: req.body.playerName,
            dob: req.body.dob,
            ageGroup: req.body.ageGroup,
            gender: req.body.gender,
            schoolName: req.body.schoolName,
            experience: req.body.experience,
            position: req.body.position,
            parentName: req.body.parentName,
            mobile: req.body.mobile,
            whatsapp: req.body.whatsapp,
            email: req.body.email,
            centre: req.body.centre,
            programme: req.body.programme,
            enquiryType: req.body.enquiryType,
            photoUrl: req.files && req.files['photo'] ? `/uploads/${req.files['photo'][0].filename}` : null,
            birthCertUrl: req.files && req.files['birthCert'] ? `/uploads/${req.files['birthCert'][0].filename}` : null,
            createdAt: new Date().toISOString(),
            status: 'Pending'
        };

        registrations.push(newReg);
        writeDb('registrations', registrations);

        res.json({ success: true, refNo, message: 'Registration submitted successfully!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Server error during registration.' });
    }
});

// Contact / General Enquiry API
app.post('/api/enquiry', (req, res) => {
    try {
        const enquiries = readDb('enquiries');
        const newEnq = {
            id: Date.now().toString(),
            name: req.body.name,
            phone: req.body.phone,
            email: req.body.email,
            message: req.body.message,
            createdAt: new Date().toISOString()
        };
        enquiries.push(newEnq);
        writeDb('enquiries', enquiries);
        res.json({ success: true, message: 'Enquiry sent successfully!' });
    } catch (err) {
        res.status(500).json({ success: false, error: 'Server error.' });
    }
});

// Get Fixtures & News for public
app.get('/api/public/content', (req, res) => {
    res.json({
        fixtures: readDb('fixtures'),
        news: readDb('news'),
        gallery: readDb('gallery')
    });
});

// --- ADMIN ROUTES ---

app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    const adminData = JSON.parse(fs.readFileSync(ADMIN_CRED_PATH, 'utf8'));

    if (username === adminData.username && bcrypt.compareSync(password, adminData.passwordHash)) {
        req.session.isAdmin = true;
        return res.json({ success: true });
    }
    res.status(401).json({ success: false, error: 'Invalid username or password' });
});

app.post('/api/admin/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true });
});

app.get('/api/admin/check', (req, res) => {
    res.json({ isAuthenticated: !!(req.session && req.session.isAdmin) });
});

app.get('/api/admin/data', requireAuth, (req, res) => {
    res.json({
        registrations: readDb('registrations'),
        enquiries: readDb('enquiries'),
        fixtures: readDb('fixtures'),
        news: readDb('news'),
        gallery: readDb('gallery')
    });
});

// Update registration status
app.put('/api/admin/registrations/:id', requireAuth, (req, res) => {
    const registrations = readDb('registrations');
    const idx = registrations.findIndex(r => r.id === req.params.id);
    if (idx !== -1) {
        registrations[idx].status = req.body.status || registrations[idx].status;
        writeDb('registrations', registrations);
        return res.json({ success: true });
    }
    res.status(404).json({ error: 'Registration not found' });
});

// Add fixture
app.post('/api/admin/fixtures', requireAuth, (req, res) => {
    const fixtures = readDb('fixtures');
    const newFix = { id: Date.now(), ...req.body };
    fixtures.push(newFix);
    writeDb('fixtures', fixtures);
    res.json({ success: true, fixture: newFix });
});

// Delete fixture
app.delete('/api/admin/fixtures/:id', requireAuth, (req, res) => {
    let fixtures = readDb('fixtures');
    fixtures = fixtures.filter(f => f.id != req.params.id);
    writeDb('fixtures', fixtures);
    res.json({ success: true });
});

// Add news
app.post('/api/admin/news', requireAuth, (req, res) => {
    const news = readDb('news');
    const newItem = { id: Date.now(), date: new Date().toISOString().split('T')[0], ...req.body };
    news.push(newItem);
    writeDb('news', news);
    res.json({ success: true, news: newItem });
});

// Delete news
app.delete('/api/admin/news/:id', requireAuth, (req, res) => {
    let news = readDb('news');
    news = news.filter(n => n.id != req.params.id);
    writeDb('news', news);
    res.json({ success: true });
});

// Add gallery item
app.post('/api/admin/gallery', requireAuth, upload.single('image'), (req, res) => {
    const gallery = readDb('gallery');
    const newItem = {
        id: Date.now(),
        title: req.body.title,
        category: req.body.category,
        url: req.file ? `/uploads/${req.file.filename}` : req.body.url
    };
    gallery.push(newItem);
    writeDb('gallery', gallery);
    res.json({ success: true, item: newItem });
});

// Delete gallery item
app.delete('/api/admin/gallery/:id', requireAuth, (req, res) => {
    let gallery = readDb('gallery');
    gallery = gallery.filter(g => g.id != req.params.id);
    writeDb('gallery', gallery);
    res.json({ success: true });
});

// Export CSV
app.get('/api/admin/export-csv', requireAuth, (req, res) => {
    const registrations = readDb('registrations');
    let csv = 'RefNo,PlayerName,DOB,AgeGroup,Gender,School,Position,ParentName,Mobile,Email,Centre,Programme,Status,Date\n';
    registrations.forEach(r => {
        csv += `"${r.refNo}","${r.playerName}","${r.dob}","${r.ageGroup}","${r.gender}","${r.schoolName || ''}","${r.position}","${r.parentName}","${r.mobile}","${r.email}","${r.centre}","${r.programme}","${r.status}","${r.createdAt}"\n`;
    });
    res.header('Content-Type', 'text/csv');
    res.attachment('karbala-registrations.csv');
    res.send(csv);
});

app.listen(PORT,'0.0.0.0', () => {
    console.log(`Karbala Football Academy server running on port ${PORT}`);
});
