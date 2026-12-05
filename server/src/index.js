import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import placesRoutes from './routes/placesRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import './db/index.js';

const app = express();

app.use(express.json());

app.use('/api/places', placesRoutes);
app.use(cors({ origin: config.clientUrl }));
app.use(errorHandler);

app.get('/', (req, res) => {
    res.json({ message: 'FreeWay API is running!' });
});

app.use('/api/places', placesRoutes);

app.listen(config.port, () => {
    console.log(`🚀 Сервер запущено на http://localhost:${config.port}`);
});