import express, { json } from 'express';
import routes from './routes/routes.js';
import dotenv from 'dotenv';
import { connectDB } from './config/database.js';

dotenv.config();

const app = express();
app.use(express.json());

app.use(routes);

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await connectDB()

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`)
        })
    } catch (e) {
        console.error("Critical Failure: Could not start server due to DB connection failure.", e.message);
        process.exit(1);
    }
}
startServer()