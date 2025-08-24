import React, { useState, useEffect } from "react";
import { Project } from "@/entities/Project";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Code2, Database, Cloud, Layers, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setIsLoading(true);
    const data = await Project.list("-created_date");
    setProjects(data);
    setIsLoading(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      generating: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      complete: "bg-green-500/20 text-green-400 border-green-500/30",
      error: "bg-red-500/20 text-red-400 border-red-500/30"
    };
    return colors[status] || colors.pending;
  };

  const getSystemTypeIcon = (type) => {
    const icons = {
      web_app: Code2,
      mobile_app: Layers,
      api_only: Database,
      desktop_app: Cloud
    };
    return icons[type] || Code2;
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              System <span className="text-neon">Architect</span>
            </h1>
            <p className="text-slate-400 text-lg">Transform ideas into complete system blueprints</p>
          </div>
          <Link to={createPageUrl("NewProject")}>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 neon-glow transition-all duration-300 px-8 py-3 text-lg">
              <Plus className="w-5 h-5 mr-2" />
              New Project
            </Button>
          </Link>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          <Card className="glass-card border-slate-700/30">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                <Code2 className="w-4 h-4" />
                Total Projects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{projects.length}</div>
            </CardContent>
          </Card>
          
          <Card className="glass-card border-slate-700/30">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                <Database className="w-4 h-4" />
                Schemas Generated
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {projects.filter(p => p.database_schema).length}
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card border-slate-700/30">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                <Layers className="w-4 h-4" />
                APIs Designed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {projects.filter(p => p.api_design).length}
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card border-slate-700/30">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                <Cloud className="w-4 h-4" />
                Architectures
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {projects.filter(p => p.cloud_architecture).length}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Projects List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">Recent Projects</h2>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(6).fill(0).map((_, i) => (
                <Card key={i} className="glass-card border-slate-700/30 animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                    <div className="h-3 bg-slate-700 rounded w-1/2"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-3 bg-slate-700 rounded"></div>
                      <div className="h-3 bg-slate-700 rounded w-2/3"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : projects.length === 0 ? (
            <Card className="glass-card border-slate-700/30 text-center py-12">
              <CardContent>
                <Code2 className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No Projects Yet</h3>
                <p className="text-slate-400 mb-6">Start by creating your first system architecture</p>
                <Link to={createPageUrl("NewProject")}>
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 neon-glow">
                    Create First Project
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => {
                const SystemIcon = getSystemTypeIcon(project.system_type);
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="cursor-pointer"
                  >
                    <Link to={createPageUrl(`Architect?id=${project.id}`)}>
                      <Card className="glass-card border-slate-700/30 hover:border-slate-600/50 transition-all duration-300 h-full">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                <SystemIcon className="w-5 h-5 text-white" />
                              </div>
                              <div>
                                <CardTitle className="text-white text-lg">{project.name}</CardTitle>
                                <p className="text-slate-400 text-sm capitalize">
                                  {project.system_type?.replace('_', ' ')}
                                </p>
                              </div>
                            </div>
                            <Badge className={getStatusColor(project.generation_status)}>
                              {project.generation_status}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-slate-300 text-sm mb-4 line-clamp-3">
                            {project.description}
                          </p>
                          
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Clock className="w-3 h-3" />
                            <span>{new Date(project.created_date).toLocaleDateString()}</span>
                          </div>
                          
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex gap-2">
                              {project.database_schema && (
                                <div className="w-2 h-2 bg-green-400 rounded-full" title="Database Schema" />
                              )}
                              {project.api_design && (
                                <div className="w-2 h-2 bg-blue-400 rounded-full" title="API Design" />
                              )}
                              {project.frontend_components && (
                                <div className="w-2 h-2 bg-purple-400 rounded-full" title="Frontend Components" />
                              )}
                              {project.cloud_architecture && (
                                <div className="w-2 h-2 bg-cyan-400 rounded-full" title="Cloud Architecture" />
                              )}
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-neon transition-colors" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}