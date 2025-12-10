import { describe, it, expect } from 'vitest'

// Rule-based response function (extracted for testing)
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

describe('Rule-Based Chatbot Tests', () => {
  
  describe('Greeting Rules', () => {
    it('should respond to "hello"', () => {
      const response = generateResponse('hello')
      expect(response).toBe("Hello! Nice to meet you. How can I assist you?")
    })

    it('should respond to "hi"', () => {
      const response = generateResponse('hi')
      expect(response).toBe("Hello! Nice to meet you. How can I assist you?")
    })

    it('should respond to "hey there"', () => {
      const response = generateResponse('hey there')
      expect(response).toBe("Hello! Nice to meet you. How can I assist you?")
    })

    it('should respond to "greetings"', () => {
      const response = generateResponse('greetings')
      expect(response).toBe("Hello! Nice to meet you. How can I assist you?")
    })
  })

  describe('How Are You Rules', () => {
    it('should respond to "how are you"', () => {
      const response = generateResponse('how are you')
      expect(response).toBe("I'm doing great, thank you for asking! I'm here to help you with any questions.")
    })

    it('should respond to "how are you doing"', () => {
      const response = generateResponse('how are you doing')
      expect(response).toBe("I'm doing great, thank you for asking! I'm here to help you with any questions.")
    })

    it('should respond to "how\'s it going"', () => {
      const response = generateResponse("how's it going")
      expect(response).toBe("I'm doing great, thank you for asking! I'm here to help you with any questions.")
    })
  })

  describe('Help Rules', () => {
    it('should respond to "help"', () => {
      const response = generateResponse('help')
      expect(response).toContain("Of course! I can help you with:")
    })

    it('should respond to "assist"', () => {
      const response = generateResponse('assist')
      expect(response).toContain("Of course! I can help you with:")
    })

    it('should respond to "support"', () => {
      const response = generateResponse('support')
      expect(response).toContain("Of course! I can help you with:")
    })
  })

  describe('Time Rules', () => {
    it('should respond to "what time"', () => {
      const response = generateResponse('what time is it')
      expect(response).toContain("The current time is")
    })

    it('should respond to "what\'s the time"', () => {
      const response = generateResponse("what's the time")
      expect(response).toContain("The current time is")
    })
  })

  describe('Date Rules', () => {
    it('should respond to "what date"', () => {
      const response = generateResponse('what date is it')
      expect(response).toContain("Today is")
    })

    it('should respond to "what\'s the date"', () => {
      const response = generateResponse("what's the date")
      expect(response).toContain("Today is")
    })

    it('should respond to "what day"', () => {
      const response = generateResponse('what day is it')
      expect(response).toContain("Today is")
    })
  })

  describe('Weather Rules', () => {
    it('should respond to "weather"', () => {
      const response = generateResponse('what is the weather')
      expect(response).toContain("I don't have access to real-time weather data")
    })

    it('should respond to "rain"', () => {
      const response = generateResponse('will it rain')
      expect(response).toContain("I don't have access to real-time weather data")
    })

    it('should respond to "sunny"', () => {
      const response = generateResponse('is it sunny')
      expect(response).toContain("I don't have access to real-time weather data")
    })
  })

  describe('Math Rules', () => {
    it('should respond to "calculate"', () => {
      const response = generateResponse('can you calculate something')
      expect(response).toContain("I can help with basic math")
    })

    it('should respond to "math"', () => {
      const response = generateResponse('help me with math')
      expect(response).toContain("I can help with basic math")
    })
  })

  describe('Bye Rules', () => {
    it('should respond to "bye"', () => {
      const response = generateResponse('bye')
      expect(response).toBe("Goodbye! It was nice chatting with you. Feel free to come back anytime!")
    })

    it('should respond to "goodbye"', () => {
      const response = generateResponse('goodbye')
      expect(response).toBe("Goodbye! It was nice chatting with you. Feel free to come back anytime!")
    })

    it('should respond to "see you"', () => {
      const response = generateResponse('see you later')
      expect(response).toBe("Goodbye! It was nice chatting with you. Feel free to come back anytime!")
    })

    it('should respond to "farewell"', () => {
      const response = generateResponse('farewell')
      expect(response).toBe("Goodbye! It was nice chatting with you. Feel free to come back anytime!")
    })

    it('should respond to "take care"', () => {
      const response = generateResponse('take care')
      expect(response).toBe("Goodbye! It was nice chatting with you. Feel free to come back anytime!")
    })
  })

  describe('Joke Rules', () => {
    it('should respond to "joke"', () => {
      const response = generateResponse('tell me a joke')
      expect(['Why did the AI go to school? To improve its learning algorithms!',
              'How many AI chatbots does it take to change a lightbulb? None, that\'s a hardware problem!',
              'What do you call an AI that tells jokes? A funny algorithm!']).toContain(response)
    })

    it('should respond to "funny"', () => {
      const response = generateResponse('say something funny')
      expect(['Why did the AI go to school? To improve its learning algorithms!',
              'How many AI chatbots does it take to change a lightbulb? None, that\'s a hardware problem!',
              'What do you call an AI that tells jokes? A funny algorithm!']).toContain(response)
    })
  })

  describe('Thanks Rules', () => {
    it('should respond to "thank you"', () => {
      const response = generateResponse('thank you')
      expect(response).toBe("You're welcome! I'm happy to help. Is there anything else you'd like to know?")
    })

    it('should respond to "thanks"', () => {
      const response = generateResponse('thanks')
      expect(response).toBe("You're welcome! I'm happy to help. Is there anything else you'd like to know?")
    })

    it('should respond to "appreciate"', () => {
      const response = generateResponse('i appreciate it')
      expect(response).toBe("You're welcome! I'm happy to help. Is there anything else you'd like to know?")
    })
  })

  describe('Default Response', () => {
    it('should return default response for unknown input', () => {
      const response = generateResponse('xyz unknown input 123')
      expect(response).toContain("That's interesting! I'm still learning")
    })

    it('should return default response for random text', () => {
      const response = generateResponse('blah blah blah')
      expect(response).toContain("That's interesting! I'm still learning")
    })
  })

  describe('Case Insensitivity', () => {
    it('should handle uppercase input', () => {
      const response = generateResponse('HELLO')
      expect(response).toBe("Hello! Nice to meet you. How can I assist you?")
    })

    it('should handle mixed case input', () => {
      const response = generateResponse('HeLLo ThErE')
      expect(response).toBe("Hello! Nice to meet you. How can I assist you?")
    })

    it('should handle lowercase with extra spaces', () => {
      const response = generateResponse('  hello  ')
      expect(response).toBe("Hello! Nice to meet you. How can I assist you?")
    })
  })
})
