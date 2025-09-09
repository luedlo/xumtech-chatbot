const express = require('express')
const cors = require('cors')
const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

const botResponses = require('./responses.js')

/**
 * Endpoint GET para la respuesta del bot.
 * La consulta del usuario se pasa como un parámetro de consulta (`query`).
 * Ejemplo de URL: http://localhost:3000/api/chatbot?message=hola
 */
app.get('/api/chatbot', (req, res) => {
    const userMessage = req.query.message
    if (!userMessage) {
        return res.status(400).json({ error: 'Falta el parámetro "message" en la consulta.' })
    }

    const sanitizedMessage = userMessage.toLowerCase().trim()

    for (const entry of botResponses) {
        if (entry.keywords.some(keyword => sanitizedMessage.includes(keyword))) {
            res.json({ response: entry.response })
            return
        }
    }

    res.json({ response: 'Lo siento, no entiendo tu consulta. ¿Puedes reformularla?' })
})

app.listen(PORT, () => {
    console.log(`XUMTECH ChatBot - BackEnd\n> API REST Server escuchando en http://localhost:${PORT}`)
})