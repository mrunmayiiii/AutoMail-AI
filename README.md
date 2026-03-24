📧 AI Email Response Generator (Chrome Extension)

An AI-powered Google Chrome Extension that automatically generates smart, context-aware email replies to improve productivity and save time.

🚀 Features
    ✉️ AI Email Reply Generation
    Generate instant replies based on email content.

    🎯 Context Awareness
    Understands the intent of emails for accurate responses.

    🎭 Tone Selection
    Choose reply tone:
    Formal
    Casual
    Friendly
    Professional

    ✍️ Editable Responses
    Modify generated replies before sending.

    ⚡ One-Click Insert
    Directly insert replies into Gmail.

    🌍 Multi-Language Support (optional)
    Generate responses in different languages.

  🧰 Tech Stack
    🔹 Frontend
    React.js
    HTML, CSS, JavaScript
    
    🔹 Backend
    Spring Boot
    REST APIs
  
    🔹 Extension

    
  Chrome Extension APIs
  Content Scripts
    ⚙️ Installation & Setup
    
    1️⃣ Clone Repository
    git clone https://github.com/your-username/email-response-generator.git
    cd email-response-generator
    
    2️⃣ Backend Setup (Spring Boot)
    cd backend
    ./mvnw spring-boot:run
    
    Runs on: http://localhost:8080
    
    3️⃣ Frontend Setup
    cd frontend
    npm install
    npm start

    Runs on: http://localhost:3000
    
    4️⃣ Load Chrome Extension
    Open Chrome
    Go to chrome://extensions/
    Enable Developer Mode
    Click Load unpacked
    Select the ext/ folder
    
    🔄 How It Works
    User opens Gmail
    Extension injects content script
    Email content is captured
    Request sent to backend API
    AI generates response
    Response displayed & inserted into email
    📌 API Endpoints (Example)
    POST /generate-reply

Request:

{
  "emailContent": "Request for meeting reschedule",
  "tone": "formal"
}

Response:

{
  "reply": "Thank you for your email. I would be happy to reschedule..."
}
