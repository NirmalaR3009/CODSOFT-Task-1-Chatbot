import { useState } from 'react'
import './App.css'

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hi! I\'m Chatbot. How can I help you today?', sender: 'bot' }
  ])
  const [input, setInput] = useState('')

  // Rule-based response system
  const generateResponse = (userMessage) => {
    const message = userMessage.toLowerCase().trim()

    // Greeting rules
    if (['hello', 'hi', 'hey', 'greetings'].some(word => message.includes(word))) {
      return "Hello! Nice to meet you. How can I assist you?"
    }

    // How are you rules
    if (['how are you', 'how are you doing', 'how\'s it going', 'how\'s it goin'].some(phrase => message.includes(phrase))) {
      return "I'm doing great, thank you for asking! I'm here to help you with any questions."
    }

    // Help rules
    if (['help', 'assist', 'support'].some(word => message.includes(word))) {
      return "Of course! I can help you with:\n• General questions\n• Information about topics\n• Problem-solving\n• Greeting conversations\n\nJust ask me anything!"
    }

    // Time rules
    if (message.includes('what time') || message.includes('what\'s the time')) {
      const now = new Date()
      return `The current time is ${now.toLocaleTimeString()}`
    }

    // Date rules
    if (message.includes('what date') || message.includes('what\'s the date') || message.includes('what day')) {
      const now = new Date()
      return `Today is ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`
    }

    // Weather rules
    if (message.includes('weather') || message.includes('rain') || message.includes('sunny')) {
      return "I don't have access to real-time weather data, but I suggest checking a weather app or website for accurate information!"
    }

    // Math rules
    if (message.includes('calculate') || message.includes('math')) {
      return "I can help with basic math! Try asking me to solve simple equations or problems."
    }

    // Bye rules
    if (['bye', 'goodbye', 'see you', 'farewell', 'take care'].some(word => message.includes(word))) {
      return "Goodbye! It was nice chatting with you. Feel free to come back anytime!"
    }

    // Joke rules
    if (message.includes('joke') || message.includes('funny')) {
      const jokes = [
        "Why did the AI go to school? To improve its learning algorithms!",
        "How many AI chatbots does it take to change a lightbulb? None, that's a hardware problem!",
        "What do you call an AI that tells jokes? A funny algorithm!"
      ]
      return jokes[Math.floor(Math.random() * jokes.length)]
    }

    // Thanks rules
    if (['thank you', 'thanks', 'thank u', 'appreciate', 'thx'].some(word => message.includes(word))) {
      return "You're welcome! I'm happy to help. Is there anything else you'd like to know?"
    }

    // Default response
    return "That's interesting! I'm still learning, but I can help with greetings, questions about time/date, or general information. Try asking me 'What time is it?' or 'How are you?'"
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (input.trim() === '') return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user'
    }
    setMessages([...messages, userMessage])

    // Generate and add bot response
    const botResponse = {
      id: messages.length + 2,
      text: generateResponse(input),
      sender: 'bot'
    }
    setTimeout(() => {
      setMessages(prev => [...prev, botResponse])
    }, 300)

    setInput('')
  }

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h1>Chatbot</h1>
        <p>Ask me anything!</p>
      </div>
      
      <div className="messages-container">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            <div className="message-content">
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSendMessage} className="input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message here..."
          className="message-input"
        />
        <button type="submit" className="send-button">Send</button>
      </form>
    </div>
  )
}

export default App
