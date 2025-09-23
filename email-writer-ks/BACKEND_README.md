# AI Email Assistant - Backend API

A Spring Boot application that generates professional email replies using Google's Gemini AI API. This REST API service accepts email content and tone preferences 3. **Connectio5. **Port Already in Use**
   - Change port in `application.properties`: `server.port=8081`
   - Kill process using the port: `netstat -ano | findstr :8080`

6. **Java Version Issues**eout**
   - Check internet connectivity
   - Verify Gemini API endpoint URL
   - Review WebClient timeout configurations

4. **Reactive Stream Errors**
   - Check error logs for reactive pipeline issues
   - Verify proper Mono/Flux chain handling
   - Ensure proper error handling in reactive streams

5. **Port Already in Use**nerate contextually appropriate email responses.

## 🚀 Features

- **AI-Powered Email Generation**: Leverages Google Gemini AI to generate professional email replies
- **Customizable Tone**: Support for different email tones (professional, friendly, formal, etc.)
- **RESTful API**: Clean REST endpoints for easy integration
- **Cross-Origin Support**: CORS enabled for frontend integration
- **Reactive Programming**: Built with Spring WebFlux for fully non-blocking operations
- **Error Handling**: Graceful error handling with fallback responses

## 🛠 Tech Stack

- **Java 21**: Latest LTS version of Java
- **Spring Boot 3.5.6**: Framework for building production-ready applications
- **Spring WebFlux**: Reactive web framework for non-blocking I/O
- **Spring WebClient**: Reactive HTTP client for external API calls
- **Maven**: Dependency management and build tool
- **Jackson**: JSON processing for API responses
- **Google Gemini AI**: AI service for email generation

## 📋 Prerequisites

- Java 21 or higher
- Maven 3.8+ (or use included Maven wrapper)
- Google Gemini AI API key
- Git (for cloning the repository)

## 🔧 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ai-email-writer-assistant.git
   cd ai-email-writer-assistant/backend
   ```

2. **Set up environment variables**
   ```bash
   # Windows PowerShell
   $env:GEMINI_URL="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent"
   $env:GEMINI_KEY="your-gemini-api-key-here"
   ```

3. **Run the application**
   ```bash
   # Using Maven wrapper (recommended)
   ./mvnw spring-boot:run
   
   # Or using installed Maven
   mvn spring-boot:run
   ```

4. **Verify the application**
   - Application will start on `http://localhost:8080`
   - Health check: `GET http://localhost:8080/actuator/health` (if actuator is enabled)

## 🌐 API Endpoints

### Generate Email Reply

**POST** `/api/email/generate`

Generates a professional email reply based on the provided content and tone.

#### Request Body
```json
{
  "emailContent": "Original email content here...",
  "tone": "professional"
}
```

#### Response
Returns a reactive stream that resolves to the generated email content as a plain text string.

**Content-Type**: `text/plain`

```
Generated professional email reply content...
```

#### Example Response
```
Dear [Name],

Thank you for reaching out regarding your order. I understand your concern about the delay, and I sincerely apologize for any inconvenience this may have caused.

I have immediately looked into your order status and will ensure that this matter receives priority attention. Our team is working diligently to resolve the delay and get your order shipped as soon as possible.

I will personally monitor the progress and provide you with an update within the next 24 hours, including a revised delivery timeline.

Thank you for your patience and understanding.

Best regards,
[Your Name]
```

#### Example cURL Request
```bash
curl -X POST http://localhost:8080/api/email/generate \
  -H "Content-Type: application/json" \
  -d '{
    "emailContent": "Hi, I need help with my order. It seems to be delayed.",
    "tone": "professional"
  }'
```

#### Supported Tones
- `professional` - Business-appropriate, formal tone
- `friendly` - Warm and approachable tone
- `formal` - Very formal and structured tone
- `casual` - Relaxed and informal tone

## 🏗 Architecture

```
src/
├── main/
│   ├── java/com/email/writer/
│   │   ├── EmailWriterSbApplication.java    # Main application class
│   │   └── app/
│   │       ├── EmailGeneratorController.java # REST controller
│   │       ├── EmailGeneratorService.java   # Business logic
│   │       └── EmailRequest.java           # Request DTO
│   └── resources/
│       └── application.properties          # Configuration
└── test/
    └── java/com/email/writer/
        └── EmailWriterSbApplicationTests.java # Tests
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `GEMINI_URL` | Google Gemini API endpoint | Yes | `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent` |
| `GEMINI_KEY` | Your Google Gemini API key | Yes | `AIza...` |

### Application Properties

The application uses the following configuration in `application.properties`:

```properties
spring.application.name=email-writer-sb
gemini.api.url=${GEMINI_URL}
gemini.api.key=${GEMINI_KEY}

# Optional WebFlux configurations
# spring.webflux.multipart.max-in-memory-size=1MB
# logging.level.reactor.netty=DEBUG
```

### Maven Dependencies

Key dependencies for reactive functionality:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webflux</artifactId>
</dependency>
<dependency>
    <groupId>io.projectreactor</groupId>
    <artifactId>reactor-test</artifactId>
    <scope>test</scope>
</dependency>
```

## 🔒 Security Considerations

- **API Key Protection**: Never commit API keys to version control
- **Environment Variables**: Use environment variables for sensitive configuration
- **CORS**: Currently configured for open access (`*`). Restrict in production
- **Rate Limiting**: Consider implementing rate limiting for production use

## 🧪 Testing

### Run tests with reactor testing
```bash
# Run all tests
./mvnw test

# Run tests with coverage
./mvnw test jacoco:report

# Run reactive integration tests
./mvnw test -Dtest="*IntegrationTest"
```

## 📦 Building for Production

### Create JAR file
```bash
./mvnw clean package
```

### Run the JAR
```bash
java -jar target/email-writer-ks-0.0.1-SNAPSHOT.jar
```

### Docker (Optional)
```dockerfile
FROM openjdk:21-jre-slim
COPY target/email-writer-ks-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

## 🐛 Troubleshooting

### Common Issues

1. **Invalid API Key**
   - Verify your Gemini API key is correct
   - Check if the API key has necessary permissions

2. **Connection Timeout**
   - Check internet connectivity
   - Verify Gemini API endpoint URL

3. **Port Already in Use**
   - Change port in `application.properties`: `server.port=8081`
   - Kill process using the port: `netstat -ano | findstr :8080`

4. **Java Version Issues**
   - Ensure Java 21+ is installed: `java -version`
   - Set `JAVA_HOME` environment variable

## 📈 Performance Considerations

### Reactive Architecture Benefits
- **Non-blocking I/O**: All external API calls use WebClient for true reactive behavior
- **Resource Efficiency**: Threads are not blocked during Gemini API calls
- **Scalability**: Can handle thousands of concurrent requests with minimal resource usage
- **Backpressure Handling**: Built-in support for managing downstream pressure

### Optimization Recommendations
- Consider implementing caching for frequently used prompts
- Monitor API rate limits for Gemini AI
- Implement proper error handling and retry mechanisms with exponential backoff
- Use connection pooling for WebClient configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For questions or issues, please:
1. Check the troubleshooting section
2. Create an issue in the repository
3. Contact the development team

## 🔄 Version History

- **v0.0.1-SNAPSHOT**: Initial release with basic email generation functionality
