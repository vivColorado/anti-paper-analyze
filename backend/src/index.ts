import express from 'express';
import cors from 'cors';

const app = express();
const port = 3000;

import paperRoutes from './routes/paper';
import path from 'path';

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api/paper', paperRoutes);

app.get('/', (req, res) => {
    res.send('Paper Analyzer Backend is running!');
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
