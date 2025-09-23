# AI Email Writer Assistant

🤖 **Intelligent email response generator powered by Google Gemini AI**

A full-stack solution featuring a Spring Boot REST API backend and Chrome extension for generating professional email replies with customizable tones.

## 🚀 Features

- **🧠 AI-Powered**: Leverages Google Gemini AI for natural language processing
- **🎨 Tone Customization**: Professional, friendly, formal, and casual response styles
- **⚡ Real-time Generation**: Fast, reactive API responses
- **🌐 Cross-Platform**: REST API + Chrome Extension
- **🔒 Secure**: Environment-based configuration for API keys
- **📱 User-Friendly**: Simple Chrome extension interface

## 🏗 Project Structure

```
ai-email-writer-assistant/
├── 📁 backend/              # Spring Boot REST API
│   ├── src/main/java/       # Java source code
│   ├── src/main/resources/  # Configuration files
│   ├── src/test/           # Unit tests
│   ├── pom.xml            # Maven dependencies
│   ├── README.md          # Backend documentation
│   └── SETUP_GUIDE.md     # Backend setup instructions
│
├── 📁 extension/           # Chrome Extension (Coming Soon)
│   ├── src/               # Extension source code
│   ├── manifest.json      # Extension configuration
│   ├── package.json       # Node.js dependencies
│   └── README.md          # Extension documentation
│
├── 📁 docs/               # Documentation & Assets
│   ├── images/           # Screenshots & diagrams
│   ├── API.md           # API documentation
│   └── DEPLOYMENT.md    # Deployment guide
│
├── .gitignore            # Git ignore rules
├── LICENSE              # MIT License
└── README.md           # This file
```

## 🛠 Tech Stack

### Backend
- **Java 21** - Latest LTS version
- **Spring Boot 3.5.6** - Application framework
- **Spring WebFlux** - Reactive programming
- **Maven** - Dependency management
- **Google Gemini AI** - AI language model

### Extension (Coming Soon)
- **TypeScript/JavaScript** - Extension logic
- **HTML/CSS** - User interface
- **Chrome Extensions API** - Browser integration
- **Webpack** - Build tooling

## 🚀 Quick Start

### Prerequisites
- Java 21+
- Maven 3.8+ (or use included wrapper)
- Google Gemini AI API key
- Chrome browser (for extension)

### 1. Clone Repository
```bash
git clone https://github.com/your-username/ai-email-writer-assistant.git
cd ai-email-writer-assistant
```

### 2. Setup Backend
```bash
cd backend
# Follow the detailed setup guide
# See backend/SETUP_GUIDE.md for complete instructions

# Quick setup:
# Set environment variables
$env:GEMINI_URL = "your-gemini-api-url"
$env:GEMINI_KEY = "your-api-key"

# Run the application
./mvnw spring-boot:run
```

### 3. Setup Extension (Coming Soon)
```bash
cd extension
npm install
npm run build
# Load extension in Chrome developer mode
```

## 📡 API Overview

### Base URL
```
http://localhost:8080/api/email
```

### Generate Email Reply
```bash
POST /generate
Content-Type: application/json

{
  "emailContent": "Original email to respond to...",
  "tone": "professional"
}
```

**Response:**
```json
"Generated professional email reply..."
```

**Supported Tones:** `professional`, `friendly`, `formal`, `casual`

## 🔧 Development

### Backend Development
```bash
cd backend
./mvnw spring-boot:run          # Run development server
./mvnw test                     # Run tests
./mvnw clean package           # Build JAR
```

### Extension Development (Coming Soon)
```bash
cd extension
npm run dev                    # Development build
npm run build                  # Production build
npm test                      # Run tests
```

## 🌟 Demo

### API Demo
```bash
curl -X POST http://localhost:8080/api/email/generate \
  -H "Content-Type: application/json" \
  -d '{
    "emailContent": "Hi, I need help with my order delay.",
    "tone": "professional"
  }'
```

### Chrome Extension Demo
*Screenshots and demo GIFs coming soon in docs/images/*

## 📚 Documentation

- **[Backend Setup Guide](backend/SETUP_GUIDE.md)** - Detailed backend setup
- **[Backend API Docs](backend/README.md)** - Complete API documentation
- **[Extension Guide](extension/README.md)** - Extension setup (coming soon)
- **[API Documentation](docs/API.md)** - Comprehensive API docs (coming soon)
- **[Deployment Guide](docs/DEPLOYMENT.md)** - Production deployment (coming soon)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Add tests for new features
- Update documentation
- Ensure all tests pass

## 🔒 Security

- **Never commit API keys** - Use environment variables
- **Rate limiting** - Implement for production use
- **Input validation** - All user inputs are validated
- **CORS policy** - Configured for security

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **📖 Documentation**: Check the respective README files in each folder
- **🐛 Issues**: [Create an issue](https://github.com/your-username/ai-email-writer-assistant/issues)
- **💬 Discussions**: [Join discussions](https://github.com/your-username/ai-email-writer-assistant/discussions)

## 🔄 Roadmap

- [x] ✅ Spring Boot REST API
- [x] ✅ Google Gemini AI integration
- [x] ✅ Tone customization
- [ ] 🚧 Chrome extension development
- [ ] 📱 Firefox extension support
- [ ] 🎨 UI/UX improvements
- [ ] 📊 Analytics dashboard
- [ ] 🔄 Email templates
- [ ] 🌍 Multi-language support

## ⭐ Show Your Support

If this project helps you, please give it a ⭐ on GitHub!

---

**Built with ❤️ for better email communication**
