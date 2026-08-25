import express from 'express';
import { isDbConnected } from '../config/database.js';
import Todo from '../models/Todo.js';

const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        message: 'API is Working'
    });
});

router.get('/health', (req, res) => {
    const connected = isDbConnected();
    
    if (connected) {
        res.status(200).json({
            "status": "UP",
            "Database": "CONNECTED"
        });
    } else {
        res.status(503).json({
            "status": "DEGRADED",
            "Database": "DISCONNECTED"
        });
    }
});

// TODO API Routes (Inline Handlers)
router.get('/api/todos', async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch todos", details: error.message });
    }
});

router.get('/api/todos/:id', async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.json(todo);
    } catch (error) {
        res.status(400).json({ error: "Invalid ID format or error fetching todo", details: error.message });
    }
});

router.post('/api/todos', async (req, res) => {
    try {
        const { title, completed } = req.body;
        if (!title) {
            return res.status(400).json({ error: "Title is required" });
        }
        const todo = await Todo.create({ title, completed });
        res.status(201).json(todo);
    } catch (error) {
        res.status(400).json({ error: "Failed to create todo", details: error.message });
    }
});

router.put('/api/todos/:id', async (req, res) => {
    try {
        const { title, completed } = req.body;
        const todo = await Todo.findByIdAndUpdate(
            req.params.id,
            { title, completed },
            { new: true, runValidators: true }
        );
        if (!todo) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.json(todo);
    } catch (error) {
        res.status(400).json({ error: "Failed to update todo", details: error.message });
    }
});

router.delete('/api/todos/:id', async (req, res) => {
    try {
        const todo = await Todo.findByIdAndDelete(req.params.id);
        if (!todo) {
            return res.status(404).json({ error: "Todo not found" });
        }
        res.json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(400).json({ error: "Failed to delete todo", details: error.message });
    }
});

export default router;