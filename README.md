# 🧠 CodeMind - AI-Powered System Architect

<p align="center">
  <img src="https://img.shields.io/badge/AI-Powered-blue?style=for-the-badge&logo=openai" alt="AI Powered">
  <img src="https://img.shields.io/badge/GROQ-Llama%203.1-green?style=for-the-badge&logo=meta" alt="GROQ Llama">
  <img src="https://img.shields.io/badge/React-18.0+-61DAFB?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/FastAPI-0.104+-009688?style=for-the-badge&logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/Status-Production%20Ready-success?style=for-the-badge" alt="Status">
</p>

<p align="center">
  <strong>Transform natural language descriptions into complete system architectures in seconds</strong>
</p>

<p align="center">
  CodeMind is an AI-powered tool that automatically generates database schemas, API designs, frontend component trees, and cloud deployment diagrams from simple project descriptions.
</p>

---

## 🌟 Key Features

### 🚀 **AI-Powered Architecture Generation**
- **Database Schema**: Interactive ER diagrams with tables, relationships, and constraints
- **REST API Design**: Complete endpoint specifications with OpenAPI export
- **Frontend Components**: Hierarchical component trees with props and state management
- **Cloud Architecture**: Deployment diagrams with service connections and scaling policies

### 🎨 **Interactive Visualizations**
- **Drag & Drop**: Rearrange database tables and cloud services
- **Zoom & Pan**: Navigate complex architectures with ease
- **Split Panes**: Resizable multi-panel interface
- **Real-time Updates**: Live preview of architecture changes

### 💼 **Professional Features**
- **User Isolation**: Each user's projects are completely separate
- **Export Options**: SQL scripts, OpenAPI specs, component JSON
- **Command Palette**: Quick navigation with Ctrl+K
- **AI Assistant**: Chat interface for architecture explanations
- **Project Management**: Tags, priorities, timelines, and task tracking

### 🔐 **Enterprise Security**
- **Secure API Integration**: GROQ API keys never exposed to frontend
- **User Authentication**: Built-in user management and session handling
- **CORS Protection**: Configurable cross-origin resource sharing
- **Data Isolation**: Multi-tenant architecture with user separation

---

## 🏗️ Architecture Overview

```mermaid
graph TB
    A[Frontend - React/Base44] --> B[FastAPI Backend]
    B --> C[GROQ Llama 3.1 70B]
    B --> D[Base44 Database]
    A --> D
    
    subgraph "Frontend Features"
        E[Interactive Diagrams]
        F[Command Palette]
        G[AI Chat Assistant]
        H[Export Tools]
    end
    
    subgraph "Backend Services"
        I[Architecture Generation]
        J[Project Management]
        K[User Authentication]
        L[Data Validation]
    end
```

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: React 18+ with base44 platform
- **Styling**: TailwindCSS with glassmorphism design
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React icon library
- **State**: Built-in base44 entity management

### **Backend**
- **Framework**: FastAPI (Python 3.8+)
- **AI Model**: GROQ Llama 3.1 70B Versatile
- **Validation**: Pydantic models
- **CORS**: FastAPI CORS middleware
- **Environment**: Python-dotenv for configuration

### **Database**
- **Primary**: Base44 managed database
- **User Management**: Built-in authentication system
- **Data Isolation**: Automatic user-based filtering

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- Node.js 16+ (for frontend development)
- GROQ API key (get it from [GROQ Console](https://console.groq.com))

### 1. Frontend Setup (Base44 Platform)

The frontend is already deployed on the base44 platform. Simply:

1. **Access the application** through your base44 dashboard
2. **Create a new project** by clicking "New Project"
3. **Describe your system** in natural language
4. **Watch the magic happen** as AI generates your architecture

### 2. Backend Setup

**Clone and setup the backend:**

```bash
# Create backend directory
mkdir codemind-backend
cd codemind-backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install fastapi==0.104.1 uvicorn==0.24.0 groq==0.4.1 python-dotenv==1.0.0 pydantic==2.5.0 python-multipart==0.0.6

# Create environment file
echo "GROQ_API_KEY=your_groq_api_key_here" > .env
```

**Create main.py** with the backend code provided in the setup instructions.

**Run the backend:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Verify backend is running:**
```bash
curl http://localhost:8000/health
```

### 3. Connect Frontend to Backend

Update the `BACKEND_URL` in `pages/Architect.js`:
```javascript
const BACKEND_URL = "http://localhost:8000"; // Your backend URL
```

---

## 📖 Usage Guide

### Creating Your First Project

1. **Navigate to Dashboard**
   - Access the main dashboard from the sidebar
   - View your existing projects or create a new one

2. **Click "New Project"**
   - Fill in project details (name, description, system type)
   - Add tags, priorities, and technical preferences
   - Select compliance requirements if needed

3. **Generate Architecture**
   - Click "Generate Complete Architecture"
   - AI will create all components automatically
   - View results in the interactive architect interface

### Using the Architect Interface

#### **Database Panel**
- **Zoom & Pan**: Use mouse wheel and drag to navigate
- **Relationship Lines**: Visual connections between tables
- **Export SQL**: Download complete database schema
- **Table Details**: Click tables to view columns and constraints

#### **API Panel**
- **Expandable Endpoints**: Click to view request/response examples
- **Method Badges**: Color-coded HTTP methods
- **Authentication Info**: Security requirements per endpoint
- **OpenAPI Export**: Download Swagger specification

#### **Frontend Panel**
- **Component Tree**: Hierarchical component structure
- **Page Navigation**: Organized by application pages
- **Props & State**: Component interface definitions
- **Export Structure**: Download component JSON

#### **Cloud Panel**
- **Service Diagram**: Interactive deployment architecture
- **Connection Lines**: Data flow between services
- **Cost Estimates**: Budget planning information
- **Scaling Policies**: Auto-scaling configurations

### Advanced Features

#### **Command Palette (Ctrl+K)**
```
Ctrl+K → Open command palette
Type project name → Quick navigation
Escape → Close palette
```

#### **AI Assistant**
- **Ask Questions**: "Why did you choose PostgreSQL?"
- **Get Explanations**: Understand architecture decisions
- **Request Changes**: "Add Redis caching layer"
- **Best Practices**: Learn optimization techniques

#### **Export Options**
- **SQL Scripts**: Complete database creation scripts
- **OpenAPI Specs**: API documentation and testing
- **Component JSON**: Frontend structure definitions
- **Architecture Diagrams**: PNG/SVG exports (coming soon)

---

## 🔧 API Documentation

### Backend Endpoints

#### **POST /generate-architecture**
Generate complete system architecture from project description.

**Request Body:**
```json
{
  "name": "E-commerce Platform",
  "description": "Online marketplace with user accounts, products, shopping cart, and payments",
  "system_type": "web_app",
  "priority": "high",
  "target_users": 10000,
  "technology_preferences": ["React", "Node.js", "PostgreSQL"],
  "compliance_requirements": ["PCI DSS", "GDPR"]
}
```

**Response:**
```json
{
  "database_schema": {
    "tables": [...],
    "performance_notes": "...",
    "scaling_strategy": "..."
  },
  "api_design": {
    "base_url": "https://api.example.com",
    "endpoints": [...],
    "security_considerations": [...]
  },
  "frontend_components": {
    "pages": [...],
    "components": [...],
    "state_management": "..."
  },
  "cloud_architecture": {
    "services": [...],
    "deployment_strategy": "...",
    "estimated_cost": "$500/month"
  },
  "dependencies": {
    "external_services": [...],
    "libraries": [...],
    "infrastructure": [...]
  },
  "tasks": [...]
}
```

#### **GET /health**
Health check endpoint for monitoring.

**Response:**
```json
{
  "status": "healthy",
  "message": "CodeMind AI Backend is running"
}
```

---

## 🔐 Security & Privacy

### **API Key Security**
- ✅ API keys stored securely in backend environment variables
- ✅ Never exposed to frontend or version control
- ✅ Encrypted communication between services
- ❌ Never hardcode API keys in source code

### **User Data Protection**
- 🔒 **User Isolation**: Each user can only access their own projects
- 🔒 **Authentication**: Built-in user management system
- 🔒 **Data Encryption**: All communications use HTTPS
- 🔒 **GDPR Compliant**: User data handling follows privacy regulations

### **Best Practices**
```bash
# Environment variables (never commit)
GROQ_API_KEY=your_secret_key_here

# Production deployment
GROQ_API_KEY=${GROQ_API_KEY}
ENVIRONMENT=production
DEBUG=false
```

---

## 🧪 Testing

### Backend Testing
```bash
# Install test dependencies
pip install pytest pytest-asyncio httpx

# Run tests
pytest tests/

# Test specific endpoint
pytest tests/test_architecture_generation.py -v
```

### Frontend Testing
```bash
# The base44 platform handles frontend testing automatically
# Use the preview interface to test UI components
```

### Manual Testing Checklist
- [ ] Create new project with various system types
- [ ] Generate architecture for different project sizes
- [ ] Test export functionality for all components
- [ ] Verify user isolation (projects don't mix)
- [ ] Check AI assistant responses
- [ ] Validate command palette navigation

---

## 🚀 Deployment

### **Backend Deployment**

#### **Using Docker**
```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### **Using Heroku**
```bash
# Create Procfile
echo "web: uvicorn main:app --host 0.0.0.0 --port $PORT" > Procfile

# Deploy
git add .
git commit -m "Deploy CodeMind backend"
git push heroku main
```

#### **Using Railway/Render**
1. Connect your GitHub repository
2. Set environment variable: `GROQ_API_KEY`
3. Deploy with one click

### **Frontend Deployment**
The frontend is automatically deployed on the base44 platform. No additional deployment steps required.

---

## 📊 Performance & Scalability

### **Current Capabilities**
- **Generation Time**: 30-60 seconds for complete architecture
- **Project Size**: Handles systems with 50+ database tables
- **Concurrent Users**: Supports multiple simultaneous generations
- **API Rate Limits**: Respects GROQ API limitations

### **Optimization Features**
- **Caching**: Generated architectures cached for quick access
- **Streaming**: Real-time updates during generation process  
- **Error Recovery**: Graceful handling of API failures
- **Progress Tracking**: Visual feedback during generation

### **Scaling Considerations**
```python
# Production configuration
uvicorn main:app --workers 4 --host 0.0.0.0 --port 8000
```

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### **Development Setup**
```bash
# Fork the repository
git clone https://github.com/yourusername/codemind.git
cd codemind

# Setup backend
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
pip install -r requirements-dev.txt

# Run in development mode
uvicorn main:app --reload
```

### **Code Style**
- **Python**: Follow PEP 8, use Black formatter
- **JavaScript**: Follow Airbnb style guide, use Prettier
- **Documentation**: Update README for any feature changes
- **Testing**: Add tests for new functionality

### **Pull Request Process**
1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Make changes and add tests
3. Update documentation if needed
4. Submit pull request with clear description

---

## 🐛 Troubleshooting

### **Common Issues**

#### **Backend won't start**
```bash
# Check Python version
python --version  # Should be 3.8+

# Verify dependencies
pip list | grep fastapi

# Check environment variables
echo $GROQ_API_KEY
```

#### **GROQ API errors**
```python
# Rate limit exceeded
# Solution: Implement retry logic with exponential backoff

# Invalid API key
# Solution: Verify key in GROQ console, regenerate if needed

# Model not available
# Solution: Check GROQ status page, try different model
```

#### **Frontend connection issues**
```javascript
// CORS errors
// Solution: Update CORS settings in backend

// Network timeout
// Solution: Increase timeout in fetch requests

// Backend URL wrong
// Solution: Verify BACKEND_URL matches your deployment
```

### **Performance Issues**
- **Slow generation**: Check GROQ API status, try smaller prompts
- **Memory usage**: Monitor backend memory, consider scaling
- **UI lag**: Check browser console for JavaScript errors

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 CodeMind

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 🌟 Acknowledgments

- **GROQ**: For providing powerful Llama 3.1 models
- **Base44**: For the excellent development platform
- **OpenAI**: For inspiring the AI-powered development tools
- **React Community**: For the amazing ecosystem of components
- **FastAPI**: For the high-performance backend framework

---

## 📞 Support & Contact

### **Getting Help**
- 📖 **Documentation**: Check this README and inline code comments
- 🐛 **Bug Reports**: Open an issue on GitHub
- 💡 **Feature Requests**: Create a feature request issue
- 💬 **Discussions**: Join our community discussions

### **Contact Information**
- **Email**: contact@codemind.ai
- **Website**: https://codemind.ai
- **GitHub**: https://github.com/codemind/codemind
- **Twitter**: @CodeMindAI

---

<p align="center">
  <strong>🚀 Built with ❤️ for developers who dream big</strong>
</p>

<p align-center">
  <img src="https://img.shields.io/github/stars/codemind/codemind?style=social" alt="GitHub stars">
  <img src="https://img.shields.io/github/forks/codemind/codemind?style=social" alt="GitHub forks">
  <img src="https://img.shields.io/github/watchers/codemind/codemind?style=social" alt="GitHub watchers">
</p>

---

**Made with 🧠 by the CodeMind Team**
