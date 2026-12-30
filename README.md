> **Labs audit status: demonstration only.** Sample lessons and simulated code results. No arbitrary code execution or real AI tutor. Backend-dependent prototype: frontend requests local FastAPI endpoints; no external system integrations. See [audit and run instructions](docs/LABS_AUDIT.md) for tested capabilities and limitations. Historical feature descriptions below are design ambitions, not validated product claims.

# ⚡ CodeSpark

![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green.svg)
![React](https://img.shields.io/badge/React-18.2-cyan.svg)
![EdTech](https://img.shields.io/badge/Coding-Education-orange.svg)
![License](https://img.shields.io/badge/License-MIT-amber.svg)

**Interactive Coding Playground** - AI-powered coding education platform

## 🎯 Features

- **Code Execution**: Real-time code compilation and run
- **AI Tutoring**: Smart hints and error explanation
- **Gamification**: XP, streaks, badges, leaderboards
- **Learning Paths**: Structured curriculum progression
- **Multi-Language**: JavaScript, Python, Java, C++
- **Progress Tracking**: Detailed learning analytics

## 🏗️ Architecture

```mermaid
graph TB
    A[User Code] --> B[Code Executor]
    B --> C[Docker Container]
    C --> D[Output Processor]
    D --> E[AI Tutor Engine]
    E --> F[Progress Tracker]
```

## 🚀 Installation

### Prerequisites
- Python 3.9+
- Node.js 18+
- Git
- Docker (for code execution)

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python main.py
```

Backend runs on `http://localhost:8016`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3016`

## 📊 Tech Stack

### Frontend
- **React 18.2** - UI Framework
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Recharts** - Data Visualization
- **Axios** - HTTP Client

### Backend
- **FastAPI** - Web Framework
- **Docker** - Code isolation
- **NumPy** - Numerical Computing
- **Uvicorn** - ASGI Server
- **Pydantic** - Data Validation

### Education
- **Code Execution** - Sandboxed runtime
- **AI Tutoring** - Smart hints
- **Gamification** - XP system
- **Analytics** - Progress tracking
- **Curriculum** - Learning paths

## 📡 API Endpoints

### `GET /lessons`
Get all available lessons

**Response:**
```json
[
  {
    "id": 1,
    "title": "Introduction to JavaScript",
    "description": "Learn the basics of JavaScript",
    "completed": true,
    "xp": 100,
    "difficulty": "Beginner"
  }
]
```

### `POST /run`
Execute user code

**Request:**
```json
{
  "code": "console.log('Hello World')",
  "language": "javascript"
}
```

**Response:**
```json
{
  "success": true,
  "output": "Hello World",
  "execution_time": 0.15,
  "memory_used": 2
}
```

### `GET /progress`
Get user learning progress

**Response:**
```json
{
  "total_xp": 1720,
  "completed": 32,
  "streak": 14,
  "level": 12,
  "current_course": "JavaScript Fundamentals"
}
```

### `GET /hint/{lesson_id}`
Get AI-powered hint

**Response:**
```json
{
  "hint": "Check your variable names for typos",
  "confidence": 85,
  "lesson_id": 3
}
```

## 💻 Supported Languages

- **JavaScript**: Web development
- **Python**: Data science, automation
- **Java**: Enterprise applications
- **C++**: Systems programming
- **TypeScript**: Type-safe JavaScript
- **Go**: Cloud-native applications

## 📈 Performance Metrics

- **Execution Time**: <2 seconds
- **Success Rate**: 85%
- **Engagement**: 70% DAU
- **Completion**: 45%
- **Learning Speed**: 2x faster
- **Retention**: 60% 30-day

## 🎓 Educational Impact

- **Accessibility**: Free for all
- **Democratization**: Global access
- **Skill Development**: Practical skills
- **Career Readiness**: Industry skills
- **Confidence**: Hands-on experience
- **Community**: Supportive environment

## 🎮 Gamification

- **XP System**: Experience points
- **Streaks**: Daily rewards
- **Badges**: Milestone recognition
- **Leaderboards**: Competition
- **Levels**: Skill progression
- **Achievements**: Special rewards

## 🔮 Future Roadmap

- [ ] Collaborative coding
- [ ] Project-based learning
- [ ] Interview prep
- [ ] Career pathing
- [ ] Community features
- [ ] Mobile app

## 📜 Standards Compliance

- **Accessibility**: WCAG 2.1
- **Privacy**: Data protection
- **Security**: Execution security
- **Content**: Educational standards
- **Accessibility**: Multi-language

## 🤝 Contributing

This is an academic project for final-year engineering students. For production deployment, integrate with actual Docker containers and implement full AI tutoring capabilities.

## 📄 License

MIT License - See LICENSE file for details

## 👥 Team

Vitarn-HQ Project Factory - Elite Batch (71-80)

---

**Built with ⚡ for learning to code**
