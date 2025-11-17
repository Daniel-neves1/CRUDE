import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import notesRouter from './routes/notes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());

app.use(express.json());


app.get('/health', (req, res) => {
    res.json({ status: 'UP', timestamp: new Date().toISOString() });
});


app.use('/notes', notesRouter);


app.listen(port, () => {
    console.log(`🚀 Servidor backend rodando em http://localhost:${port}`);
});