const chatMessages = document.getElementById('chat-messages')
const userInput = document.getElementById('user-input')
const sendBtn = document.getElementById('send-btn')

const API_URL = 'http://localhost:3000/api/chatbot'

/**
 * Añade un mensaje al contenedor del chat.
 * @param {string} message - El texto del mensaje.
 * @param {string} sender - 'user' o 'bot'.
 */
function addMessage(message, sender) {
    const messageDiv = document.createElement('div')
    messageDiv.classList.add('message', `${sender}-message`)
    messageDiv.textContent = message
    chatMessages.appendChild(messageDiv)
    chatMessages.scrollTop = chatMessages.scrollHeight
}

/**
 * Procesa la entrada del usuario y obtiene la respuesta del bot de la API.
 */
async function processUserMessage() {
    const message = userInput.value.trim()
    if (message === '') return

    addMessage(message, 'user')
    userInput.value = ''

    const botTypingMessage = 'Escribiendo...'
    const typingElement = document.createElement('div')
    typingElement.classList.add('message', 'bot-message')
    typingElement.textContent = botTypingMessage
    chatMessages.appendChild(typingElement)
    chatMessages.scrollTop = chatMessages.scrollHeight

    try {
        const response = await fetch(`${API_URL}?message=${encodeURIComponent(message)}`)
        if (!response.ok) {
            throw new Error('La respuesta de la red no fue correcta')
        }
        const data = await response.json()

        chatMessages.removeChild(typingElement)
        addMessage(data.response, 'bot')
    } catch (error) {
        console.error('Error al obtener la respuesta del bot:', error)
        chatMessages.removeChild(typingElement)
        addMessage('Lo siento, ha ocurrido un error de conexión con el servidor. Por favor, inténtalo de nuevo.', 'bot')
    }
}

sendBtn.addEventListener('click', processUserMessage)

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        processUserMessage()
    }
})