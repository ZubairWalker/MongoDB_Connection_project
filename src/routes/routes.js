import express from 'express';
import { isDbConnected } from '../config/database.js';

const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        message: 'API is Wokring'
    })
});

router.get('/health', (req, res) => {
    
    const connected = isDbConnected()
    
    if(connected) {
        res.status(200).json({
            "status": "UP",
            "Database": "CONNECTED"
        })
    } else {
        res.status(503).json({
            "status": "DEGRADED",
            "Database": "DISCONNECTED"
        })
    }
})

export default router;