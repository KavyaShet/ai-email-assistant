# Email Writer Backend - Setup Guide

This comprehensive guide will walk you through setting up the Email Writer Backend application from scratch. Follow these steps to get your development environment ready and the application running.

## 📋 Prerequisites Check

Before starting, ensure you have the following installed:

### Required Software

1. **Java Development Kit (JDK) 21 or higher**
   - Download from: [Oracle JDK](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://adoptium.net/)
   - Verify installation: `java -version`
   - Expected output should show version 21 or higher

2. **Maven 3.8+ (Optional - Project includes Maven Wrapper)**
   - Download from: [Apache Maven](https://maven.apache.org/download.cgi)
   - Verify installation: `mvn -version`
   - Note: You can use the included Maven wrapper (`mvnw.cmd`) instead

3. **Git**
   - Download from: [Git for Windows](https://git-scm.com/download/win)
   - Verify installation: `git --version`

4. **Google Gemini AI API Key and URL**
   - Sign up at: [Google AI Studio](https://aistudio.google.com/)
   - Generate an API key in your project settings
   - Find the API endpoint URL in the [Gemini API documentation](https://ai.google.dev/docs/gemini_api_overview)
   - Look for the "generateContent" endpoint for your preferred model (e.g., gemini-1.5-flash-latest)

### Optional Tools

- **IDE**: IntelliJ IDEA, Eclipse, or VS Code with Java extensions
- **Postman** or similar tool for API testing
- **Docker** (for containerized deployment)

## 🚀 Step-by-Step Setup

### Step 1: Clone the Repository

```powershell
# Clone the repository
git clone <repository-url>
cd email-writer-ks

# Verify project structure
dir
```

### Step 2: Environment Configuration

#### Option A: Using Environment Variables (Recommended)

```powershell
# Set environment variables for current session
# Find the correct URL in Google Gemini API documentation
$env:GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/[MODEL_NAME]:generateContent"
$env:GEMINI_KEY = "your-actual-api-key-here"

# Example for gemini-1.5-flash-latest model:
# $env:GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent"

# Verify variables are set
echo $env:GEMINI_URL
echo $env:GEMINI_KEY
```

**How to find the correct GEMINI_URL:**
1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Go to the API documentation or "Get API Key" section
3. Look for the REST API endpoint format
4. Choose your preferred model (e.g., `gemini-1.5-flash-latest`, `gemini-pro`)
5. The URL format is: `https://generativelanguage.googleapis.com/v1beta/models/[MODEL_NAME]:generateContent`

#### Option B: Using Local Properties File

Create `src/main/resources/application-local.properties` (this file won't be committed):

```properties
# application-local.properties (local development only)
# Replace [MODEL_NAME] with your chosen Gemini model
gemini.api.url=https://generativelanguage.googleapis.com/v1beta/models/[MODEL_NAME]:generateContent
gemini.api.key=your-actual-api-key-here
logging.level.com.email.writer=DEBUG

# Example with gemini-1.5-flash-latest:
# gemini.api.url=https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent
```

Then run with local profile:
```powershell
./mvnw.cmd spring-boot:run -Dspring.profiles.active=local
```

#### Option C: Using .env File

1. Copy the example file:
```powershell
copy .env.example .env
```

2. Edit `.env` with your actual API key and URL:
```bash
# Find the correct URL in Google Gemini API documentation
GEMINI_URL=https://generativelanguage.googleapis.com/v1beta/models/[MODEL_NAME]:generateContent
GEMINI_KEY=your-actual-api-key-here

# Example:
# GEMINI_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent
```

3. Load environment variables before running:
```powershell
# Load environment variables from .env file
Get-Content .env | ForEach-Object {
    $name, $value = $_.split('=')
    Set-Item -Path "env:$name" -Value $value
}
```

### Step 3: Install Dependencies

```powershell
# Using Maven Wrapper (Recommended)
./mvnw.cmd clean install

# Or using installed Maven
mvn clean install
```

Expected output should end with:
```
[INFO] BUILD SUCCESS
[INFO] Total time: XX.XXX s
```

### Step 4: Run the Application

#### Option A: Using Maven (Development)

```powershell
# Using Maven Wrapper
./mvnw.cmd spring-boot:run

# Or using installed Maven
mvn spring-boot:run
```

#### Option B: Using JAR file (Production-like)

```powershell
# Build the JAR
./mvnw.cmd clean package

# Run the JAR
java -jar target/email-writer-ks-0.0.1-SNAPSHOT.jar
```

### Step 5: Verify Installation

#### Check Application Status

1. **Application Logs**: Look for this message in the console:
   ```
   Started EmailWriterSbApplication in X.XXX seconds
   ```

2. **Port Binding**: Verify the application is running on port 8080:
   ```
   Tomcat started on port 8080 (http)
   ```

#### Test the API

**Using PowerShell with Invoke-RestMethod:**

```powershell
# Test the email generation endpoint
$headers = @{
    "Content-Type" = "application/json"
}

$body = @{
    emailContent = "Hello, I need assistance with my recent order. It appears to be delayed and I would like an update on its status."
    tone = "professional"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:8080/api/email/generate" -Method POST -Headers $headers -Body $body

Write-Output $response
```

**Using cURL (if available):**

```bash
curl -X POST http://localhost:8080/api/email/generate \
  -H "Content-Type: application/json" \
  -d '{
    "emailContent": "Hello, I need assistance with my recent order.",
    "tone": "professional"
  }'
```

## 🔧 Development Environment Setup

### IDE Configuration

#### IntelliJ IDEA Setup

1. **Import Project**:
   - File → Open → Select project directory
   - Choose "Import as Maven project"

2. **Configure JDK**:
   - File → Project Structure → Project Settings → Project
   - Set Project SDK to Java 21

3. **Enable Lombok**:
   - Install Lombok plugin
   - Settings → Build → Compiler → Annotation Processors → Enable annotation processing

4. **Run Configuration**:
   - Run → Edit Configurations → Add New → Application
   - Main class: `com.email.writer.EmailWriterSbApplication`
   - Environment variables: Add `GEMINI_URL` and `GEMINI_KEY`

#### VS Code Setup

1. **Install Extensions**:
   - Extension Pack for Java
   - Spring Boot Extension Pack

2. **Configure Environment**:
   - Create `.vscode/launch.json`:
   ```json
   {
     "version": "0.2.0",
     "configurations": [
       {
         "type": "java",
         "name": "EmailWriterSbApplication",
         "request": "launch",
         "mainClass": "com.email.writer.EmailWriterSbApplication",
         "env": {
           "GEMINI_URL": "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent",
           "GEMINI_KEY": "your-api-key-here"
         }
       }
     ]
   }
   ```

### Database Setup (Future Enhancement)

Currently, the application doesn't use a database, but you may want to add one:

```xml
<!-- Add to pom.xml if needed -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>
```

## 🐛 Troubleshooting Common Issues

### Issue 1: Java Version Mismatch

**Error**: `java.lang.UnsupportedClassVersionError`

**Solution**:
```powershell
# Check Java version
java -version

# Check JAVA_HOME
echo $env:JAVA_HOME

# Set JAVA_HOME if needed
$env:JAVA_HOME = "C:\Program Files\Java\jdk-21"
```

### Issue 2: Maven Not Found

**Error**: `'mvn' is not recognized as an internal or external command`

**Solution**:
```powershell
# Use Maven Wrapper instead
./mvnw.cmd clean install

# Or add Maven to PATH
$env:PATH += ";C:\apache-maven-3.9.5\bin"
```

### Issue 3: Port Already in Use

**Error**: `Port 8080 was already in use`

**Solution**:
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or change application port
# Add to application.properties: server.port=8081
```

### Issue 4: API Key Issues

**Error**: `Invalid API key` or `Authentication failed`

**Solution**:
1. Verify API key is correct
2. Check if API key has necessary permissions
3. Ensure environment variable is set:
   ```powershell
   echo $env:GEMINI_KEY
   ```

### Issue 5: Firewall/Antivirus Blocking

**Error**: Connection timeouts or blocked requests

**Solution**:
1. Add Java to firewall exceptions
2. Temporarily disable antivirus to test
3. Check corporate firewall settings

## 🚀 Production Deployment

### Using Docker

1. **Create Dockerfile**:
```dockerfile
FROM openjdk:21-jre-slim

WORKDIR /app

COPY target/email-writer-ks-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080

ENV GEMINI_URL=${GEMINI_URL}
ENV GEMINI_KEY=${GEMINI_KEY}

ENTRYPOINT ["java", "-jar", "app.jar"]
```

2. **Build and Run**:
```powershell
# Build the application
./mvnw.cmd clean package

# Build Docker image
docker build -t email-writer-backend .

# Run container
docker run -d -p 8080:8080 \
  -e GEMINI_URL="your-gemini-url" \
  -e GEMINI_KEY="your-api-key" \
  email-writer-backend
```

### Using Windows Service

1. **Create Service Wrapper** (using WinSW):
```xml
<!-- email-writer-service.xml -->
<service>
  <id>EmailWriterService</id>
  <name>Email Writer Backend</name>
  <description>Email Writer Backend Service</description>
  <executable>java</executable>
  <arguments>-jar "C:\path\to\email-writer-ks-0.0.1-SNAPSHOT.jar"</arguments>
  <env name="GEMINI_URL" value="your-gemini-url"/>
  <env name="GEMINI_KEY" value="your-api-key"/>
</service>
```

## 📊 Monitoring and Logging

### Enable Actuator (Optional)

Add to `pom.xml`:
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Add to `application.properties`:
```properties
management.endpoints.web.exposure.include=health,info,metrics
management.endpoint.health.show-details=always
```

### Logging Configuration

Create `logback-spring.xml` in `src/main/resources`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
    <include resource="org/springframework/boot/logging/logback/defaults.xml"/>
    
    <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
        <encoder>
            <pattern>%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n</pattern>
        </encoder>
    </appender>
    
    <root level="INFO">
        <appender-ref ref="CONSOLE"/>
    </root>
</configuration>
```

## 🔐 Security Hardening

### Production Security Checklist

- [ ] Remove CORS wildcard (`*`) and specify allowed origins
- [ ] Implement rate limiting
- [ ] Add input validation and sanitization
- [ ] Enable HTTPS
- [ ] Implement proper error handling (don't expose stack traces)
- [ ] Add authentication/authorization if needed
- [ ] Regular security updates

### Example Security Configuration

```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList("https://your-frontend-domain.com"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
```

## 📞 Getting Help

If you encounter issues not covered in this guide:

1. **Check Logs**: Look for error messages in the console output
2. **GitHub Issues**: Search existing issues or create a new one
3. **Stack Overflow**: Tag questions with `spring-boot` and `java`
4. **Documentation**: Refer to [Spring Boot Documentation](https://docs.spring.io/spring-boot/docs/current/reference/html/)

## ✅ Success Checklist

After completing this setup, you should have:

- [ ] Java 21+ installed and configured
- [ ] Project cloned and dependencies installed
- [ ] Environment variables configured
- [ ] Application running on port 8080
- [ ] API responding to test requests
- [ ] IDE configured for development
- [ ] Understanding of the project structure

Congratulations! Your Email Writer Backend is now ready for development and testing.
