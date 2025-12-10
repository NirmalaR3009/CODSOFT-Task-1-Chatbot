// Rule-based response function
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

// Simple test framework
let passed = 0
let failed = 0

function assertEquals(actual, expected, testName) {
  if (actual === expected) {
    console.log(`✅ PASS: ${testName}`)
    passed++
  } else {
    console.log(`❌ FAIL: ${testName}`)
    console.log(`   Expected: ${expected}`)
    console.log(`   Got: ${actual}`)
    failed++
  }
}

function assertContains(actual, substring, testName) {
  if (actual.includes(substring)) {
    console.log(`✅ PASS: ${testName}`)
    passed++
  } else {
    console.log(`❌ FAIL: ${testName}`)
    console.log(`   Expected to contain: ${substring}`)
    console.log(`   Got: ${actual}`)
    failed++
  }
}

function assertIsOneOf(actual, options, testName) {
  if (options.includes(actual)) {
    console.log(`✅ PASS: ${testName}`)
    passed++
  } else {
    console.log(`❌ FAIL: ${testName}`)
    console.log(`   Expected one of: ${options.join(', ')}`)
    console.log(`   Got: ${actual}`)
    failed++
  }
}

console.log("\n" + "=".repeat(70))
console.log("RULE-BASED CHATBOT TEST SUITE")
console.log("=".repeat(70) + "\n")

console.log("📋 TEST CASE 1: GREETING RULES")
console.log("-".repeat(70))
assertEquals(generateResponse('hello'), "Hello! Nice to meet you. How can I assist you?", "Test 1.1: Respond to 'hello'")
assertEquals(generateResponse('Hi'), "Hello! Nice to meet you. How can I assist you?", "Test 1.2: Respond to 'Hi' (case insensitive)")
assertEquals(generateResponse('  hey  '), "Hello! Nice to meet you. How can I assist you?", "Test 1.3: Handle extra spaces")
assertEquals(generateResponse('greetings'), "Hello! Nice to meet you. How can I assist you?", "Test 1.4: Respond to 'greetings'")

console.log("\n📋 TEST CASE 2: HOW ARE YOU RULES")
console.log("-".repeat(70))
assertEquals(generateResponse('how are you'), "I'm doing great, thank you for asking! I'm here to help you with any questions.", "Test 2.1: Respond to 'how are you'")
assertEquals(generateResponse('how are you doing'), "I'm doing great, thank you for asking! I'm here to help you with any questions.", "Test 2.2: Respond to 'how are you doing'")
assertEquals(generateResponse("how's it going"), "I'm doing great, thank you for asking! I'm here to help you with any questions.", "Test 2.3: Respond to \"how's it going\"")
assertEquals(generateResponse("HOW'S IT GOIN"), "I'm doing great, thank you for asking! I'm here to help you with any questions.", "Test 2.4: Case insensitive for how are you")

console.log("\n📋 TEST CASE 3: HELP RULES")
console.log("-".repeat(70))
assertContains(generateResponse('help'), "Of course! I can help you with:", "Test 3.1: Respond to 'help'")
assertContains(generateResponse('I need assist'), "Of course! I can help you with:", "Test 3.2: Respond to 'assist'")
assertContains(generateResponse('customer support'), "Of course! I can help you with:", "Test 3.3: Respond to 'support'")

console.log("\n📋 TEST CASE 4: TIME RULES")
console.log("-".repeat(70))
assertContains(generateResponse('what time is it'), "The current time is", "Test 4.1: Respond to 'what time is it'")
assertContains(generateResponse("what's the time"), "The current time is", "Test 4.2: Respond to \"what's the time\"")

console.log("\n📋 TEST CASE 5: DATE RULES")
console.log("-".repeat(70))
assertContains(generateResponse('what date is it'), "Today is", "Test 5.1: Respond to 'what date is it'")
assertContains(generateResponse("what's the date"), "Today is", "Test 5.2: Respond to \"what's the date\"")
assertContains(generateResponse('what day'), "Today is", "Test 5.3: Respond to 'what day'")

console.log("\n📋 TEST CASE 6: WEATHER RULES")
console.log("-".repeat(70))
assertContains(generateResponse('what is the weather'), "I don't have access to real-time weather data", "Test 6.1: Respond to 'weather'")
assertContains(generateResponse('will it rain'), "I don't have access to real-time weather data", "Test 6.2: Respond to 'rain'")
assertContains(generateResponse('is it sunny'), "I don't have access to real-time weather data", "Test 6.3: Respond to 'sunny'")

console.log("\n📋 TEST CASE 7: MATH RULES")
console.log("-".repeat(70))
assertContains(generateResponse('can you calculate 2+2'), "I can help with basic math", "Test 7.1: Respond to 'calculate'")
assertContains(generateResponse('do some math'), "I can help with basic math", "Test 7.2: Respond to 'math'")

console.log("\n📋 TEST CASE 8: BYE RULES")
console.log("-".repeat(70))
assertEquals(generateResponse('bye'), "Goodbye! It was nice chatting with you. Feel free to come back anytime!", "Test 8.1: Respond to 'bye'")
assertEquals(generateResponse('goodbye'), "Goodbye! It was nice chatting with you. Feel free to come back anytime!", "Test 8.2: Respond to 'goodbye'")
assertEquals(generateResponse('see you later'), "Goodbye! It was nice chatting with you. Feel free to come back anytime!", "Test 8.3: Respond to 'see you'")
assertEquals(generateResponse('farewell'), "Goodbye! It was nice chatting with you. Feel free to come back anytime!", "Test 8.4: Respond to 'farewell'")
assertEquals(generateResponse('take care'), "Goodbye! It was nice chatting with you. Feel free to come back anytime!", "Test 8.5: Respond to 'take care'")

console.log("\n📋 TEST CASE 9: JOKE RULES")
console.log("-".repeat(70))
const jokeResponse1 = generateResponse('tell me a joke')
const validJokes = [
  "Why did the AI go to school? To improve its learning algorithms!",
  "How many AI chatbots does it take to change a lightbulb? None, that's a hardware problem!",
  "What do you call an AI that tells jokes? A funny algorithm!"
]
assertIsOneOf(jokeResponse1, validJokes, "Test 9.1: Return one of the predefined jokes")
const jokeResponse2 = generateResponse('that joke was funny')
assertIsOneOf(jokeResponse2, validJokes, "Test 9.2: Return joke for 'funny' keyword")

console.log("\n📋 TEST CASE 10: THANKS RULES")
console.log("-".repeat(70))
assertEquals(generateResponse('thank you'), "You're welcome! I'm happy to help. Is there anything else you'd like to know?", "Test 10.1: Respond to 'thank you'")
assertEquals(generateResponse('thanks'), "You're welcome! I'm happy to help. Is there anything else you'd like to know?", "Test 10.2: Respond to 'thanks'")
assertEquals(generateResponse('i appreciate it'), "You're welcome! I'm happy to help. Is there anything else you'd like to know?", "Test 10.3: Respond to 'appreciate'")
assertEquals(generateResponse('thx'), "You're welcome! I'm happy to help. Is there anything else you'd like to know?", "Test 10.4: Respond to 'thx'")

console.log("\n📋 TEST CASE 11: DEFAULT RESPONSE")
console.log("-".repeat(70))
assertContains(generateResponse('xyz unknown input 123'), "That's interesting! I'm still learning", "Test 11.1: Return default for unknown input")
assertContains(generateResponse('blah blah blah'), "That's interesting! I'm still learning", "Test 11.2: Return default for random text")

console.log("\n📋 TEST CASE 12: CASE INSENSITIVITY")
console.log("-".repeat(70))
assertEquals(generateResponse('HELLO'), "Hello! Nice to meet you. How can I assist you?", "Test 12.1: Handle UPPERCASE")
assertEquals(generateResponse('HeLLo ThErE'), "Hello! Nice to meet you. How can I assist you?", "Test 12.2: Handle MixedCase")
assertEquals(generateResponse('GOODBYE'), "Goodbye! It was nice chatting with you. Feel free to come back anytime!", "Test 12.3: Case insensitive goodbye")

console.log("\n" + "=".repeat(70))
console.log("TEST RESULTS SUMMARY")
console.log("=".repeat(70))
console.log(`✅ Passed: ${passed}`)
console.log(`❌ Failed: ${failed}`)
console.log(`📊 Total:  ${passed + failed}`)
console.log(`📈 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(2)}%`)
console.log("=".repeat(70) + "\n")

if (failed === 0) {
  console.log("🎉 All tests passed! The chatbot is working perfectly!")
} else {
  console.log(`⚠️  ${failed} test(s) failed. Please review the issues above.`)
}
