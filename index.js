const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());

// ✅ MONGODB CONNECTION
const mongoURI = "mongodb+srv://patelanjali3_user:Anjali015@cluster0.jgjp78n.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(mongoURI)
    .then(() => console.log("✅ MongoDB Connected Successfully!"))
    .catch((err) => console.log("❌ MongoDB Error:", err));

// --- API ROUTES ---
let tasks = [
    { id: 1, title: "Backend Fix", status: "Done" }
];

app.get('/api/tasks', (req, res) => res.json(tasks));
app.post('/api/tasks', (req, res) => { tasks.push(req.body); res.json(req.body); });
app.delete('/api/tasks/:id', (req, res) => { tasks = tasks.filter(t => t.id != req.params.id); res.json({msg:"Deleted"}); });
app.put('/api/tasks/:id', (req, res) => { res.json({msg:"Updated"}); });

// --- DEPLOYMENT CODE (Fixed) ---

app.use(express.static(path.join(__dirname, 'dist')));

// 👇 YAHAN BADLAV KIYA HAI (Yeh line kabhi crash nahi hogi)
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));