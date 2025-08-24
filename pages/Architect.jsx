import React, { useState, useEffect } from "react";
import { Project } from "@/entities/Project";
import { InvokeLLM } from "@/integrations/Core";
import { motion } from "framer-motion";
import { Database, Code, Layers, Cloud, Download, MessageSquare, Loader2 } from "lucide-react";

import SplitPaneLayout from "../components/architect/SplitPaneLayout";
import DatabasePanel from "../components/architect/DatabasePanel";
import APIPanel from "../components/architect/APIPanel";
import FrontendPanel from "../components/architect/FrontendPanel";
import CloudPanel from "../components/architect/CloudPanel";
import AIAssistant from "../components/architect/AIAssistant";

export default function Architect() {
  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);

  useEffect(() => {
    loadProject();
  }, []);

  useEffect(() => {
    if (project && project.generation_status === "pending") {
      generateArchitecture();
    }
  }, [project]);

  const loadProject = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('id');
    
    if (projectId) {
      const data = await Project.list(`id=${projectId}`);
      if (data.length > 0) {
        setProject(data[0]);
      }
    }
    setIsLoading(false);
  };

  const generateArchitecture = async () => {
    if (!project) return;
    
    setIsGenerating(true);
    await Project.update(project.id, { generation_status: "generating" });
    
    try {
      // Generate database schema
      const dbResponse = await InvokeLLM({
        prompt: `Generate a comprehensive database schema for this system: "${project.description}". 
                System type: ${project.system_type}.
                Return a detailed schema with tables, columns, relationships, and constraints.
                For each table, include a 'position' object with 'x' and 'y' coordinates for diagramming.`,
        response_json_schema: {
          type: "object",
          properties: {
            tables: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  description: { type: "string" },
                  position: { type: "object", properties: { x: { type: "number" }, y: { type: "number" } } },
                  columns: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        type: { type: "string" },
                        constraints: { type: "string" },
                        description: { type: "string" }
                      }
                    }
                  },
                  relationships: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        type: { type: "string" },
                        target_table: { type: "string" },
                        foreign_key: { type: "string" },
                        reference_key: { type: "string" }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      });

      // Generate API design
      const apiResponse = await InvokeLLM({
        prompt: `Design a comprehensive REST API for this system: "${project.description}".
                System type: ${project.system_type}.
                Include all necessary endpoints with methods, paths, request/response examples, and authentication requirements.`,
        response_json_schema: {
          type: "object",
          properties: {
            base_url: { type: "string" },
            authentication: { type: "string" },
            endpoints: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  method: { type: "string" },
                  path: { type: "string" },
                  description: { type: "string" },
                  parameters: { type: "array", items: { type: "object" } },
                  request_body: { type: "object" },
                  response_example: { type: "object" },
                  auth_required: { type: "boolean" }
                }
              }
            }
          }
        }
      });

      // Generate frontend components
      const frontendResponse = await InvokeLLM({
        prompt: `Design a frontend component architecture for this system: "${project.description}".
                System type: ${project.system_type}.
                Create a hierarchical component tree with pages, layouts, and reusable components.`,
        response_json_schema: {
          type: "object",
          properties: {
            pages: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  path: { type: "string" },
                  description: { type: "string" },
                  components: { type: "array", items: { type: "string" } }
                }
              }
            },
            components: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  type: { type: "string" },
                  description: { type: "string" },
                  props: { type: "array", items: { type: "string" } },
                  children: { type: "array", items: { type: "string" } }
                }
              }
            }
          }
        }
      });

      // Generate cloud architecture
      const cloudResponse = await InvokeLLM({
        prompt: `Design a cloud deployment architecture for this system: "${project.description}".
                System type: ${project.system_type}.
                Include services, databases, storage, CDN, and connections.
                For each service, include a 'position' object with 'x' and 'y' coordinates for diagramming.`,
        response_json_schema: {
          type: "object",
          properties: {
            services: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  type: { type: "string" },
                  description: { type: "string" },
                  position: { type: "object", properties: { x: { type: "number" }, y: { type: "number" } } },
                  connections: { type: "array", items: { type: "string" } }
                }
              }
            },
            deployment_strategy: { type: "string" },
            estimated_cost: { type: "string" }
          }
        }
      });

      // Update project with generated data
      const updatedProject = await Project.update(project.id, {
        database_schema: dbResponse,
        api_design: apiResponse,
        frontend_components: frontendResponse,
        cloud_architecture: cloudResponse,
        generation_status: "complete"
      });

      setProject(updatedProject);
    } catch (error) {
      console.error("Error generating architecture:", error);
      await Project.update(project.id, { generation_status: "error" });
    }
    
    setIsGenerating(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-neon mx-auto mb-4" />
          <p className="text-slate-400">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400">Project not found</p>
        </div>
      </div>
    );
  }

  const panels = [
    {
      id: 'database',
      title: 'Database Schema',
      icon: Database,
      component: <DatabasePanel project={project} />,
      data: project.database_schema
    },
    {
      id: 'api',
      title: 'API Design',
      icon: Code,
      component: <APIPanel project={project} />,
      data: project.api_design
    },
    {
      id: 'frontend',
      title: 'Frontend Components',
      icon: Layers,
      component: <FrontendPanel project={project} />,
      data: project.frontend_components
    },
    {
      id: 'cloud',
      title: 'Cloud Architecture',
      icon: Cloud,
      component: <CloudPanel project={project} />,
      data: project.cloud_architecture
    }
  ];

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="glass-card border-b border-slate-700/30 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">{project.name}</h1>
            <p className="text-sm text-slate-400 capitalize">{project.system_type?.replace('_', ' ')}</p>
          </div>
          
          <div className="flex items-center gap-3">
            {isGenerating && (
              <div className="flex items-center gap-2 text-blue-400">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Generating Architecture...</span>
              </div>
            )}
            
            <button
              onClick={() => setShowAIAssistant(!showAIAssistant)}
              className="flex items-center gap-2 px-3 py-2 glass-card border-slate-700/30 rounded-lg hover:bg-slate-700/30 transition-colors text-slate-300 hover:text-white"
            >
              <MessageSquare className="w-4 h-4" />
              <span>AI Assistant</span>
            </button>
          </div>
        </div>
      </div>

      {/* Split Pane Layout */}
      <div className="flex-1 overflow-hidden">
        <SplitPaneLayout panels={panels} isGenerating={isGenerating} />
      </div>

      {/* AI Assistant */}
      <AIAssistant 
        project={project}
        isOpen={showAIAssistant}
        onClose={() => setShowAIAssistant(false)}
      />
    </div>
  );
}