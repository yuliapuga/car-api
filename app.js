const express = require('express');
const app = express();
const carRoutes = require('./routes/carRoutes');

app.use(express.json());
app.use('/api/cars', carRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running http://localhost:${PORT}`);
});

