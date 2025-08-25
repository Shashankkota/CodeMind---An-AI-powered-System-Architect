from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import os
from groq import Groq
from dotenv import load_dotenv
import json

load_dotenv()

app = FastAPI(title="CodeMind AI Backend", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure this properly for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Groq client
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

class ProjectRequest(BaseModel):
    name: str
    description: str
    system_type: str
    priority: str = "medium"
    estimated_timeline: Optional[str] = None
    budget_range: Optional[str] = None
    target_users: Optional[int] = None
    technology_preferences: List[str] = []
    compliance_requirements: List[str] = []
    tags: List[str] = []

class ArchitectureResponse(BaseModel):
    database_schema: Dict[str, Any]
    api_design: Dict[str, Any]
    frontend_components: Dict[str, Any]
    cloud_architecture: Dict[str, Any]
    dependencies: Dict[str, Any]
    tasks: List[Dict[str, Any]]

def generate_with_groq(prompt: str, schema: Dict[str, Any]) -> Dict[str, Any]:
    """Generate response using GROQ Llama 3 Mini model"""
    try:
        # Add JSON schema instruction to prompt
        enhanced_prompt = f"""{prompt}

IMPORTANT: Return your response as a valid JSON object that matches this exact schema:
{json.dumps(schema, indent=2)}

Make sure your response is properly formatted JSON with no additional text before or after the JSON object."""

        completion = client.chat.completions.create(
            model="llama-3.1-70b-versatile",  # Using the most capable model
            messages=[
                {
                    "role": "system", 
                    "content": "You are an expert system architect. Always respond with valid JSON that matches the requested schema exactly. Do not include any text outside the JSON response."
                },
                {"role": "user", "content": enhanced_prompt}
            ],
            temperature=0.7,
            max_tokens=4096,
        )
        
        response_text = completion.choices[0].message.content.strip()
        
        # Try to parse JSON
        try:
            return json.loads(response_text)
        except json.JSONDecodeError:
            # If JSON parsing fails, try to extract JSON from the response
            start = response_text.find('{')
            end = response_text.rfind('}') + 1
            if start != -1 and end != -1:
                json_text = response_text[start:end]
                return json.loads(json_text)
            else:
                raise HTTPException(status_code=500, detail="Invalid JSON response from AI")
                
    except Exception as e:
        print(f"GROQ API Error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"AI generation failed: {str(e)}")

@app.post("/generate-architecture", response_model=ArchitectureResponse)
async def generate_architecture(project: ProjectRequest):
    """Generate complete system architecture using GROQ AI"""
    
    try:
        # Generate Database Schema
        db_schema = generate_with_groq(
            f"""Generate a comprehensive database schema for the project "{project.name}".

Project Details:
- Description: {project.description}
- System Type: {project.system_type}
- Priority: {project.priority}
- Expected Users: {project.target_users or 'Not specified'}
- Budget Range: {project.budget_range or 'Not specified'}
- Technologies: {', '.join(project.technology_preferences) if project.technology_preferences else 'Not specified'}
- Compliance: {', '.join(project.compliance_requirements) if project.compliance_requirements else 'None'}
- Tags: {', '.join(project.tags) if project.tags else 'None'}

Create a detailed relational database schema with tables, columns, relationships, indexes, and constraints.
Include position coordinates for visualization.""",
            {
                "type": "object",
                "properties": {
                    "tables": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "name": {"type": "string"},
                                "description": {"type": "string"},
                                "position": {"type": "object", "properties": {"x": {"type": "number"}, "y": {"type": "number"}}},
                                "columns": {
                                    "type": "array",
                                    "items": {
                                        "type": "object",
                                        "properties": {
                                            "name": {"type": "string"},
                                            "type": {"type": "string"},
                                            "constraints": {"type": "string"},
                                            "description": {"type": "string"},
                                            "index": {"type": "boolean"}
                                        }
                                    }
                                },
                                "relationships": {
                                    "type": "array",
                                    "items": {
                                        "type": "object",
                                        "properties": {
                                            "type": {"type": "string"},
                                            "target_table": {"type": "string"},
                                            "foreign_key": {"type": "string"},
                                            "reference_key": {"type": "string"}
                                        }
                                    }
                                }
                            }
                        }
                    },
                    "performance_notes": {"type": "string"},
                    "scaling_strategy": {"type": "string"}
                }
            }
        )

        # Generate API Design
        api_design = generate_with_groq(
            f"""Design a comprehensive REST API for "{project.name}".

Project Context:
- Description: {project.description}
- System Type: {project.system_type}
- Expected Users: {project.target_users or 'Not specified'}
- Technologies: {', '.join(project.technology_preferences) if project.technology_preferences else 'Not specified'}
- Compliance: {', '.join(project.compliance_requirements) if project.compliance_requirements else 'None'}

Design RESTful endpoints with proper authentication, rate limiting, and error handling.""",
            {
                "type": "object",
                "properties": {
                    "base_url": {"type": "string"},
                    "version": {"type": "string"},
                    "authentication": {"type": "string"},
                    "rate_limiting": {"type": "string"},
                    "endpoints": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "method": {"type": "string"},
                                "path": {"type": "string"},
                                "description": {"type": "string"},
                                "parameters": {"type": "array"},
                                "request_body": {"type": "object"},
                                "response_example": {"type": "object"},
                                "auth_required": {"type": "boolean"},
                                "rate_limit": {"type": "string"}
                            }
                        }
                    },
                    "security_considerations": {"type": "array", "items": {"type": "string"}}
                }
            }
        )

        # Generate Frontend Components
        frontend_components = generate_with_groq(
            f"""Design a frontend component architecture for "{project.name}".

Project Context:
- Description: {project.description}
- System Type: {project.system_type}
- Technologies: {', '.join(project.technology_preferences) if project.technology_preferences else 'Not specified'}
- Target Users: {project.target_users or 'Not specified'}

Create a modern, scalable component architecture.""",
            {
                "type": "object",
                "properties": {
                    "framework_recommendations": {"type": "array", "items": {"type": "string"}},
                    "pages": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "name": {"type": "string"},
                                "path": {"type": "string"},
                                "description": {"type": "string"},
                                "components": {"type": "array", "items": {"type": "string"}},
                                "auth_required": {"type": "boolean"}
                            }
                        }
                    },
                    "components": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "name": {"type": "string"},
                                "type": {"type": "string"},
                                "description": {"type": "string"},
                                "props": {"type": "array", "items": {"type": "string"}},
                                "children": {"type": "array", "items": {"type": "string"}},
                                "reusable": {"type": "boolean"}
                            }
                        }
                    },
                    "state_management": {"type": "string"},
                    "styling_approach": {"type": "string"}
                }
            }
        )

        # Generate Cloud Architecture
        cloud_architecture = generate_with_groq(
            f"""Design a cloud deployment architecture for "{project.name}".

Project Context:
- Description: {project.description}
- System Type: {project.system_type}
- Expected Users: {project.target_users or 'Not specified'}
- Budget Range: {project.budget_range or 'Not specified'}
- Technologies: {', '.join(project.technology_preferences) if project.technology_preferences else 'Not specified'}
- Compliance: {', '.join(project.compliance_requirements) if project.compliance_requirements else 'None'}

Design for scalability, performance, and cost-effectiveness.""",
            {
                "type": "object",
                "properties": {
                    "services": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "name": {"type": "string"},
                                "type": {"type": "string"},
                                "description": {"type": "string"},
                                "position": {"type": "object", "properties": {"x": {"type": "number"}, "y": {"type": "number"}}},
                                "connections": {"type": "array", "items": {"type": "string"}},
                                "scaling_policy": {"type": "string"},
                                "estimated_cost": {"type": "string"}
                            }
                        }
                    },
                    "deployment_strategy": {"type": "string"},
                    "estimated_cost": {"type": "string"},
                    "monitoring_strategy": {"type": "string"},
                    "backup_strategy": {"type": "string"}
                }
            }
        )

        # Generate Dependencies
        dependencies = generate_with_groq(
            f"""Analyze dependencies for "{project.name}".

Create a comprehensive dependency map and integration requirements.""",
            {
                "type": "object",
                "properties": {
                    "external_services": {"type": "array", "items": {"type": "string"}},
                    "libraries": {"type": "array", "items": {"type": "string"}},
                    "infrastructure": {"type": "array", "items": {"type": "string"}},
                    "integrations": {"type": "array", "items": {"type": "string"}}
                }
            }
        )

        # Generate Tasks
        tasks_response = generate_with_groq(
            f"""Create a detailed project timeline with tasks for "{project.name}".

Break down the project into phases and tasks with realistic time estimates.""",
            {
                "type": "object",
                "properties": {
                    "phases": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "name": {"type": "string"},
                                "description": {"type": "string"},
                                "estimated_duration": {"type": "string"},
                                "tasks": {
                                    "type": "array",
                                    "items": {
                                        "type": "object",
                                        "properties": {
                                            "id": {"type": "string"},
                                            "title": {"type": "string"},
                                            "description": {"type": "string"},
                                            "phase": {"type": "string"},
                                            "estimated_hours": {"type": "number"},
                                            "dependencies": {"type": "array", "items": {"type": "string"}},
                                            "status": {"type": "string"}
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        )

        # Flatten tasks
        all_tasks = []
        for phase in tasks_response.get("phases", []):
            for task in phase.get("tasks", []):
                task["phase"] = phase["name"]
                all_tasks.append(task)

        return ArchitectureResponse(
            database_schema=db_schema,
            api_design=api_design,
            frontend_components=frontend_components,
            cloud_architecture=cloud_architecture,
            dependencies=dependencies,
            tasks=all_tasks
        )

    except Exception as e:
        print(f"Generation Error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Architecture generation failed: {str(e)}")

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "message": "CodeMind AI Backend is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
