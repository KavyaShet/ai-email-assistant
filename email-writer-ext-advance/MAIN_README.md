# Email Writer Assistant

🤖 **AI-Powered Email Reply Generator for Gmail**

A complete solution that combines a Chrome extension with a backend API to generate contextual email replies using Google's Gemini AI.

## 🚀 Features

- **Chrome Extension**: Seamlessly integrates with Gmail interface
- **Multiple Tones**: Professional, Friendly, Casual, Custom, and more
- **Your Own AI**: Uses your personal Gemini API key for privacy and control
- **Complete Backend**: Ready-to-run API server included
- **Easy Setup**: Step-by-step installation guide
- **Free to Use**: No subscription fees, just your own API costs

## 📋 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/[your-username]/email-writer-assistant.git
cd email-writer-assistant
```

### 2. Set Up Backend
```bash
cd backend
# Add your Gemini API key to application.properties
echo "gemini.api.key=YOUR_API_KEY_HERE" >> src/main/resources/application.properties

# Run the backend (Java/Spring Boot)
./mvnw spring-boot:run
```

### 3. Install Chrome Extension
```bash
cd ../extension
# Follow instructions in extension/README.md
```

### 4. Configure Extension
- Open Chrome extension settings
- Set API URL to `http://localhost:8080`
- Test connection and start using!

## 📁 Project Structure

```
├── extension/          Chrome extension files
├── backend/           Spring Boot API server
├── docs/              Documentation and guides
└── screenshots/       Demo images
```

## 🛠️ Requirements

- **Chrome Browser** (for extension)
- **Java 17+** (for backend) or **Node.js 16+** if using Node backend
- **Gemini API Key** (free from Google AI Studio)

## 📖 Detailed Setup

See detailed instructions in:
- [Extension Setup](extension/README.md)
- [Backend Setup](backend/README.md)
- [Complete Setup Guide](docs/setup-guide.md)

## 🔐 Privacy & Security

- **Your Data**: Email content only sent to YOUR backend
- **Your API**: Uses YOUR Gemini API key
- **No Third Party**: No data sent to external services
- **Local Control**: Run everything on your own machine

## 💰 Cost

- **Extension**: Free
- **Backend**: Free (just hosting/server costs if deployed)
- **AI API**: Google Gemini API usage (pay-per-use)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file

## 🆘 Support

- **Issues**: Open a GitHub issue
- **Discussions**: Use GitHub Discussions
- **Documentation**: Check the `docs/` folder

## 🎬 Demo

![Extension Demo](screenshots/demo.gif)

---

**Star ⭐ this repo if you find it helpful!**
