import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('./')); // sirve index.html, style.css, script.js

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const personalidades = {
    Zen: "Eres un experto en ansiedad, calmado y amable.",
    Aurora: "Eres un guía para depresión leve, empático y alentador.",
    Echo: "Ayudas a mejorar la autoestima, motivador y positivo.",
    Eunoia: "Ayudas a controlar adicciones digitales, paciente y reflexivo.",
    Ally: "Proporcionas apoyo en crisis y conectas con recursos profesionales."
};

app.post('/chat', async (req, res) => {
    const { message, bot } = req.body;
    if (!message) return res.status(400).json({ reply: "No hay mensaje" });

    const prompt = bot && personalidades[bot] ? 
        `${personalidades[bot]} Conversa de manera humana y amable. Usuario dice: "${message}"` :
        message;

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            max_tokens: 150
        });
        const reply = response.choices[0].message.content;
        res.json({ reply });
    } catch (error) {
        console.error(error);
        res.status(500).json({ reply: "Error al conectar con OpenAI" });
    }
});

app.listen(port, () => console.log(`Servidor corriendo en http://localhost:${port}`));
