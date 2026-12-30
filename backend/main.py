from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import random
import numpy as np

app = FastAPI(title="CodeSpark API", version="1.0.0")

@app.middleware("http")
async def mark_demo(request, call_next):
    response = await call_next(request)
    response.headers["X-Vitharn-Demo"] = "synthetic"
    return response


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173", "http://127.0.0.1:4173", "http://localhost:4173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated coding education platform
class LearningPlatform:
    def __init__(self):
        self.lessons = []
        self.progress = {}
        self.initialize_system()
    
    def initialize_system(self):
        """Initialize learning platform"""
        self.lessons = [
            {
                "id": 1,
                "title": "Introduction to JavaScript",
                "description": "Learn the basics of JavaScript programming",
                "completed": True,
                "xp": 100,
                "difficulty": "Beginner"
            },
            {
                "id": 2,
                "title": "Variables and Data Types",
                "description": "Understanding variables, strings, numbers, and booleans",
                "completed": True,
                "xp": 150,
                "difficulty": "Beginner"
            },
            {
                "id": 3,
                "title": "Functions and Scope",
                "description": "Learn how to create and use functions",
                "completed": False,
                "xp": 200,
                "difficulty": "Intermediate"
            },
            {
                "id": 4,
                "title": "Arrays and Objects",
                "description": "Working with complex data structures",
                "completed": False,
                "xp": 250,
                "difficulty": "Intermediate"
            },
            {
                "id": 5,
                "title": "DOM Manipulation",
                "description": "Interact with web pages using JavaScript",
                "completed": False,
                "xp": 300,
                "difficulty": "Advanced"
            }
        ]
        
        self.progress = {
            "total_xp": 1720,
            "completed": 32,
            "streak": 14,
            "level": 12,
            "current_course": "JavaScript Fundamentals"
        }
    
    def execute_code(self, code, language):
        """
        Execute user code in sandboxed environment.
        In production, this would:
        - Use Docker containers for isolation
        - Implement resource limits
        - Capture stdout/stderr
        - Measure execution time
        - Provide security checks
        """
        # Simulate code execution
        execution_time = random.uniform(0.1, 2.0)
        success = random.random() > 0.1
        
        return {
            "success": success,
            "output": "Hello, CodeSpark!" if success else "SyntaxError: Unexpected token",
            "execution_time": execution_time,
            "memory_used": random.randint(1, 10)
        }
    
    def generate_hint(self, lesson_id, user_code):
        """
        Generate AI-powered hints for stuck students.
        In production, this would:
        - Analyze code patterns
        - Identify common mistakes
        - Provide contextual hints
        - Suggest improvements
        - Reference documentation
        """
        hints = [
            "Check your variable names for typos",
            "Make sure you're using the correct syntax",
            "Consider using a loop for this task",
            "Remember to close your brackets",
            "Check the function parameters"
        ]
        
        return {
            "hint": random.choice(hints),
            "confidence": random.randint(70, 95),
            "related_lesson": lesson_id
        }

platform = LearningPlatform()

class CodeRequest(BaseModel):
    code: str
    language: str = "javascript"

@app.get("/")
async def root():
    return {"message": "CodeSpark API - Interactive Coding Playground (synthetic demo)"}

@app.get("/lessons")
async def get_lessons():
    """
    Get all available lessons.
    In production, this would:
    - Query lesson database
    - Include difficulty ratings
    - Show prerequisite lessons
    - Provide estimated time
    """
    return platform.lessons

@app.get("/progress")
async def get_progress():
    """
    Get user learning progress.
    In production, this would:
    - Query user progress database
    - Show detailed analytics
    - Include achievement badges
    - Provide personalized recommendations
    """
    return platform.progress

@app.post("/run")
async def run_code(request: CodeRequest):
    """
    Execute user code.
    In production, this would:
    - Run in sandboxed environment
    - Capture output and errors
    - Measure performance
    - Provide detailed feedback
    - Save execution history
    """
    if request.code != 'console.log("Hello World")' or request.language != "javascript":
        raise HTTPException(status_code=422, detail="Only the built-in sample is supported; code is never executed")
    result = {"success": True, "output": "Hello World (sample output)", "execution_time": 0, "memory_used": 0}
    
    return {
        "success": result["success"],
        "output": result["output"],
        "execution_time": result["execution_time"],
        "memory_used": result["memory_used"]
    }

@app.get("/hint/{lesson_id}")
async def get_hint(lesson_id: int):
    """
    Get AI-powered hint for lesson.
    In production, this would:
    - Analyze user's current code
    - Identify specific issues
    - Provide contextual help
    - Suggest next steps
    """
    hint = platform.generate_hint(lesson_id, "")
    
    return {
        "hint": hint["hint"],
        "confidence": hint["confidence"],
        "lesson_id": lesson_id
    }

@app.get("/leaderboard")
async def get_leaderboard():
    """
    Get global leaderboard.
    In production, this would:
    - Query user rankings
    - Show top performers
    - Include weekly/monthly rankings
    - Provide achievement highlights
    """
    return {
        "top_users": [
            {"rank": 1, "username": "CodeMaster", "xp": 15420},
            {"rank": 2, "username": "DevNinja", "xp": 14850},
            {"rank": 3, "username": "ByteWizard", "xp": 13900},
            {"rank": 4, "username": "ScriptKiddie", "xp": 12500},
            {"rank": 5, "username": "HackHero", "xp": 11800}
        ],
        "your_rank": 42,
        "total_users": 15420
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8016)
