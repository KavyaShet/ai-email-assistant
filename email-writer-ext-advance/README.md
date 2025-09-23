# Email Writer Assistant

An AI-powered Chrome extension that helps you generate professional email replies directly in Gmail using your own Gemini API.

## Features

- **AI-Powered Replies:** Generate contextual email responses using Google's Gemini AI
- **Multiple Tones:** Choose from predefined tones (Professional, Friendly, Casual, etc.) or create custom tones
- **Gmail Integration:** Seamlessly integrates with Gmail's compose interface
- **Your Own API:** Use your own Gemini API key for complete control and privacy
- **Easy Configuration:** Simple settings page to configure your API

## Prerequisites

### Backend Setup (Required)
You need to set up a backend API that integrates with Google's Gemini AI. Here's what you need:

1. **Get a Gemini API Key:**
   - Go to [Google AI Studio](https://aistudio.google.com/)
   - Create an account and get your API key
   - Keep this key secure!

2. **Backend Options:**
   
   **Option A: Java Spring Boot (Recommended)**
   ```bash
   # Clone or create a Spring Boot project
   # Add these to your application.properties:
   gemini.api.key=YOUR_GEMINI_API_KEY_HERE
   gemini.api.url=GEMINI_URL_HERE
   server.port=8080
   
   # Or set as environment variable:
   export GEMINI_API_KEY=your_actual_api_key_here
   export GEMINI_API_URL=GEMINI_URL_HERE
   ```

   **Option B: Node.js Express**
   ```javascript
   // Set environment variable:
   process.env.GEMINI_API_KEY = 'your_actual_api_key_here';
   ```

   **Option C: Python Flask**
   ```python
   # Set environment variable:
   import os
   os.environ['GEMINI_API_KEY'] = 'your_actual_api_key_here'
   ```

3. **Required API Endpoints:**
   Your backend must have these endpoints:
   ```
   POST /api/email/generate
   GET /api/health (optional, for testing)
   ```

## Installation

### Step 1: Install the Extension
1. Download this extension folder
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked" and select the extension folder

### Step 2: Configure Settings
1. Click the extension icon in Chrome toolbar
2. Right-click and select "Options" or go to `chrome://extensions/` and click "Details" > "Extension options"
3. Enter your backend API URL (default: `http://localhost:8080`)
4. Optionally enter your API key (if not configured in backend)
5. Click "Test Connection" to verify setup
6. Click "Save Settings"

### Step 3: Start Your Backend
Make sure your backend API is running with your Gemini API key configured.

## Usage

1. Open Gmail and compose a new email or reply
2. Select your desired tone from the dropdown
3. Click the "AI Reply" button
4. The generated response will be inserted into your compose box

## Backend API Reference

Your backend should implement this endpoint:

```
POST /api/email/generate
Content-Type: application/json

Request Body:
{
  "emailContent": "string - the email content to reply to",
  "tone": "string - the desired tone (professional, friendly, etc.)"
}

Response:
Plain text response with the generated email reply
```

Optional health check endpoint:
```
GET /api/health
Response: 200 OK
```

## Security & Privacy

- **Your Data:** All email content is only sent to YOUR backend API
- **API Keys:** Store your Gemini API key securely in your backend, not in the extension
- **No Third-Party:** No data is sent to any third-party services except your own API and Google's Gemini (via your API)

## Troubleshooting

### Common Issues:

1. **"Please configure your API URL" error:**
   - Go to extension options and set your backend URL
   - Make sure your backend is running

2. **Connection failed:**
   - Check if your backend is running on the specified port
   - Verify your Gemini API key is correctly configured
   - Check browser console for detailed error messages

3. **No response generated:**
   - Check your backend logs for errors
   - Verify your Gemini API key has sufficient quota
   - Ensure the `/api/email/generate` endpoint is working

### Backend Logs:
Check your backend application logs for detailed error messages.

## Example Backend Implementation

Here's a simple Spring Boot controller example:

```java
@RestController
@RequestMapping("/api")
public class EmailController {
    
    @Value("${gemini.api.key}")
    private String geminiApiKey;
    
    @PostMapping("/email/generate")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest request) {
        // Implementation to call Gemini API with request.emailContent and request.tone
        // Return the generated response
    }
    
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("OK");
    }
}
```

## Cost Considerations

- Gemini API has usage-based pricing
- You control costs by managing your own API key and usage
- Monitor your API usage in Google AI Studio

## Support

For issues:
1. Check your backend logs first
2. Verify Gemini API key and quota
3. Test the backend API endpoints directly
4. Check browser developer console for errors

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
