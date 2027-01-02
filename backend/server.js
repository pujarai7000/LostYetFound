import express from 'express';

const app = express();
app.use(express.json());
const PORT = 3001;


const items = [
    {
        id: "101",
        name: "Wallet",
        description: "Black leather",
        location: "Central Library"
    },
    {
        id: "102",
        name: "Water Bottle",
        description: "Blue in color",
        location: "Commons"
    }
];
// Our first API endpoint
app.get('/', (req, res) => {
    res.send('LostYetFound backend is working!');
});

app.get('/items', (req, res) => {
    res.json(items);
});

app.post('/items', (req, res) => {
    const newItem = req.body;

    console.log(newItem);
    items.push(newItem);

    res.json({
        message: 'Item received successfully!'
    });
});

// Start the server
app.listen(PORT, '127.0.0.1', (error) => {
    if (error) {
        console.error(error);
        return;
    }

    console.log(`Server running on port ${PORT}`);
});