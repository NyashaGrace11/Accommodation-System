// Chatbot Functionality
class StudentChatbot {
    constructor() {
        this.fab = document.getElementById('chatbot-fab');
        this.widget = document.getElementById('chatbot-widget');
        this.toggle = document.getElementById('chatbot-toggle');
        this.messagesContainer = document.getElementById('chatbot-messages');
        this.input = document.getElementById('chatbot-input');
        this.sendButton = document.getElementById('chatbot-send');

        this.responses = {
            greeting: [
                "Hi there! How can I help you with your accommodation search today?",
                "Hello! Looking for information about our accommodations?",
                "Welcome! What would you like to know about our student housing?"
            ],
            accommodation: [
                "We offer both single and shared rooms. Would you like to browse our available accommodations?",
                "Our accommodations range from $80-$120 per month. Visit our Accommodation page to see all options!",
                "We have great options like Varsity Heights and Midlands Park. Check out the Accommodation section!"
            ],
            apply: [
                "To apply for accommodation, visit our Apply page and fill out the application form. It takes just a few minutes!",
                "Ready to apply? Head over to our Apply page and complete the form with your details.",
                "The application process is simple! Just visit the Apply page and follow the steps."
            ],
            pricing: [
                "Single rooms are $120/month and shared rooms are $80/month.",
                "Our pricing is competitive! Single rooms at $120 and shared rooms at $80 per month.",
                "We offer affordable options: shared rooms from $80/month and single rooms from $120/month."
            ],
            support: [
                "I'm here 24/7 to help! What specific information do you need?",
                "Feel free to ask me anything about accommodations, applications, or our system!",
                "I can help with questions about pricing, room types, application process, and more!"
            ],
            thanks: [
                "You're welcome! Is there anything else I can help with?",
                "Happy to help! Need any other information?",
                "Glad I could assist! Anything else you'd like to know?"
            ]
        };

        this.keywords = {
            accommodation: ['room', 'accommodation', 'housing', 'apartment', 'flat', 'stay'],
            apply: ['apply', 'application', 'how to apply', 'submit', 'form'],
            pricing: ['price', 'cost', 'how much', 'expensive', 'cheap', 'afford', 'monthly'],
            greeting: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
            thanks: ['thanks', 'thank you', 'appreciate', 'cheers', 'thankyou']
        };

        this.init();
    }

    init() {
        // Event listeners
        this.fab.addEventListener('click', () => this.toggleChat());
        this.toggle.addEventListener('click', () => this.toggleChat());
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    toggleChat() {
        this.widget.classList.toggle('active');
        this.fab.classList.toggle('active');
        this.toggle.setAttribute('aria-expanded', this.widget.classList.contains('active'));
        this.fab.setAttribute('aria-expanded', this.widget.classList.contains('active'));

        if (this.widget.classList.contains('active')) {
            this.input.focus();
        }
    }

    sendMessage() {
        const message = this.input.value.trim();
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user-message');
        this.input.value = '';

        // Simulate typing delay
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot-message');
        }, 600);
    }

    addMessage(text, className) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${className}`;
        const p = document.createElement('p');
        p.textContent = text;
        messageDiv.appendChild(p);
        this.messagesContainer.appendChild(messageDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();

        // Check keywords
        if (this.matchesKeyword(message, 'greeting')) {
            return this.getRandomResponse('greeting');
        } else if (this.matchesKeyword(message, 'accommodation')) {
            return this.getRandomResponse('accommodation');
        } else if (this.matchesKeyword(message, 'apply')) {
            return this.getRandomResponse('apply');
        } else if (this.matchesKeyword(message, 'pricing')) {
            return this.getRandomResponse('pricing');
        } else if (this.matchesKeyword(message, 'thanks')) {
            return this.getRandomResponse('thanks');
        } else {
            return this.getRandomResponse('support');
        }
    }

    matchesKeyword(message, category) {
        return this.keywords[category].some(keyword => message.includes(keyword));
    }

    getRandomResponse(category) {
        const responses = this.responses[category];
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new StudentChatbot();
});
