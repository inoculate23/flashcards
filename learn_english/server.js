import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// API endpoint to fetch images from Pexels
app.get('/api/image', async (req, res) => {
    const { query } = req.query;
    
    if (!query) {
        return res.status(400).json({ error: 'Query parameter is required' });
    }
    
    if (!process.env.PEXELS_API_KEY) {
        return res.status(500).json({ error: 'Pexels API key not configured' });
    }
    
    try {
        const fetch = (await import('node-fetch')).default;
        const response = await fetch(
            `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
            {
                headers: {
                    Authorization: process.env.PEXELS_API_KEY
                }
            }
        );
        
        if (!response.ok) {
            return res.status(response.status).json({ error: 'Pexels API error' });
        }
        
        const data = await response.json();
        
        if (data.photos && data.photos.length > 0) {
            res.json({ imageUrl: data.photos[0].src.medium });
        } else {
            res.json({ imageUrl: null });
        }
    } catch (error) {
        console.error('Error fetching from Pexels:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`✨ Learn English Flashcards server running on http://localhost:${PORT}`);
    console.log(`🔑 Pexels API key: ${process.env.PEXELS_API_KEY ? 'Configured ✓' : 'Not configured ✗'}`);
});
