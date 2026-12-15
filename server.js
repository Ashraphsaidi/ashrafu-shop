const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;

let products = [
    { id: 1, name: "Classic T-Shirt", price: 25000, old: 35000, cat: "Fashion", img: "👕" },
    { id: 2, name: "Running Sneakers", price: 89000, old: 120000, cat: "Fashion", img: "👟" },
    { id: 3, name: "Smartphone", price: 450000, old: 550000, cat: "Electronics", img: "📱" },
    { id: 4, name: "Smart Watch", price: 120000, old: 180000, cat: "Electronics", img: "⌚" },
    { id: 5, name: "Backpack", price: 55000, old: 75000, cat: "Fashion", img: "🎒" },
    { id: 6, name: "Headphones", price: 65000, old: 95000, cat: "Electronics", img: "🎧" },
];

app.use(express.static(__dirname));
app.use(express.json());
app.use((req,res,next)=>{res.header('Access-Control-Allow-Origin','*');res.header('Access-Control-Allow-Headers','Content-Type');res.header('Access-Control-Allow-Methods','GET,POST,PUT,DELETE,OPTIONS');if(req.method==='OPTIONS')return res.sendStatus(200);next();});

app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => console.log('Backend running on port ' + PORT));
