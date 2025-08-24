import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cloud, Server, Database, Zap, Download, Loader2, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const serviceIcons = {
  frontend: Cloud,
  backend: Server,
  database: Database,
  cache: Zap,
  storage: Database,
  cdn: Cloud,
  loadbalancer: Server,
  api: Server,
  web: Cloud,
  mobile: Cloud
};

export default function CloudPanel({ project }) {
  const cloud = project.cloud_architecture;
  const [zoomLevel, setZoomLevel] = useState(1);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const exportDiagram = () => {
    if (!cloud) return;
    
    const diagram = {
      project_name: project.name,
      services: cloud.services || [],
      deployment_strategy: cloud.deployment_strategy,
      estimated_cost: cloud.estimated_cost
    };

    const blob = new Blob([JSON.stringify(diagram, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.replace(/\s+/g, '_')}_cloud_architecture.json`;
    a.click();
  };

  const getServiceIcon = (type) => {
    const normalizedType = type.toLowerCase();
    return serviceIcons[normalizedType] || Server;
  };

  const getServiceColor = (type) => {
    const colors = {
      frontend: "from-blue-500 to-blue-600",
      backend: "from-green-500 to-green-600",
      database: "from-purple-500 to-purple-600",
      cache: "from-orange-500 to-orange-600",
      storage: "from-cyan-500 to-cyan-600",
      cdn: "from-pink-500 to-pink-600",
      api: "from-emerald-500 to-emerald-600",
      web: "from-indigo-500 to-indigo-600"
    };
    return colors[type.toLowerCase()] || "from-gray-500 to-gray-600";
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - dragOffset.x, y: e.clientY - dragOffset.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setDragOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const zoom = (delta) => {
    setZoomLevel(prev => Math.max(0.5, Math.min(2, prev + delta)));
  };

  if (!cloud) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-neon mx-auto mb-4" />
          <p className="text-slate-400">Generating cloud architecture...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full relative bg-slate-900/20">
      {/* Controls */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <Button
          onClick={() => zoom(0.1)}
          size="sm"
          variant="outline"
          className="glass-card border-slate-700/30 text-slate-300 hover:text-white"
        >
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button
          onClick={() => zoom(-0.1)}
          size="sm"
          variant="outline"
          className="glass-card border-slate-700/30 text-slate-300 hover:text-white"
        >
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button
          onClick={exportDiagram}
          size="sm"
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
        >
          <Download className="w-4 h-4 mr-2" />
          Export Diagram
        </Button>
      </div>

      {/* Info Cards */}
      <div className="absolute top-4 left-4 z-10 space-y-2">
        {cloud.deployment_strategy && (
          <div className="glass-card border-slate-700/30 p-3 max-w-xs">
            <h4 className="text-sm font-semibold text-white mb-1">Deployment Strategy</h4>
            <p className="text-xs text-slate-300">{cloud.deployment_strategy}</p>
          </div>
        )}
        {cloud.estimated_cost && (
          <div className="glass-card border-slate-700/30 p-3">
            <h4 className="text-sm font-semibold text-white mb-1">Estimated Cost</h4>
            <p className="text-sm font-bold text-green-400">{cloud.estimated_cost}</p>
          </div>
        )}
      </div>

      {/* Interactive Canvas */}
      <div 
        className="w-full h-full overflow-hidden cursor-move"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div 
          className="relative w-full h-full"
          style={{
            transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) scale(${zoomLevel})`,
            transformOrigin: 'center center'
          }}
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {/* Draw connections */}
            {cloud.services?.map((service, serviceIndex) => 
              service.connections?.map((connection, connIndex) => {
                const sourceIndex = serviceIndex;
                const targetIndex = cloud.services.findIndex(s => s.name === connection);
                if (targetIndex === -1) return null;
                
                const sourceX = (sourceIndex % 4) * 280 + 140;
                const sourceY = Math.floor(sourceIndex / 4) * 200 + 100;
                const targetX = (targetIndex % 4) * 280 + 140;
                const targetY = Math.floor(targetIndex / 4) * 200 + 100;
                
                return (
                  <motion.line
                    key={`${service.name}-${connection}-${connIndex}`}
                    x1={sourceX}
                    y1={sourceY}
                    x2={targetX}
                    y2={targetY}
                    stroke="#00d4ff"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ 
                      pathLength: 1, 
                      opacity: 0.7,
                      strokeDashoffset: [0, -10]
                    }}
                    transition={{ 
                      pathLength: { duration: 1, delay: serviceIndex * 0.2 },
                      strokeDashoffset: { duration: 2, repeat: Infinity, ease: "linear" }
                    }}
                  />
                );
              })
            )}
          </svg>

          {/* Services */}
          <div className="relative p-8">
            {cloud.services?.map((service, index) => {
              const ServiceIcon = getServiceIcon(service.type);
              const x = (index % 4) * 280;
              const y = Math.floor(index / 4) * 200;
              
              return (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, scale: 0.8, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  className="absolute pointer-events-auto"
                  style={{ left: x, top: y }}
                >
                  <Card className="glass-card border-slate-700/30 w-64 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-12 h-12 bg-gradient-to-br ${getServiceColor(service.type)} rounded-xl flex items-center justify-center shadow-lg`}>
                          <ServiceIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{service.name}</h3>
                          <Badge 
                            variant="outline" 
                            className="text-xs bg-slate-800/50 border-slate-600/50"
                          >
                            {service.type}
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-sm text-slate-300 mb-3">{service.description}</p>
                      
                      {service.connections && service.connections.length > 0 && (
                        <div>
                          <h4 className="text-xs font-medium text-slate-400 mb-2">Connected to:</h4>
                          <div className="flex flex-wrap gap-1">
                            {service.connections.map((connection, i) => (
                              <span
                                key={i}
                                className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded border border-cyan-500/30"
                              >
                                {connection}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mini-map */}
      <div className="absolute bottom-4 right-4 w-48 h-32 glass-card border-slate-700/30 rounded-lg overflow-hidden">
        <div className="w-full h-full bg-slate-900/50 p-2">
          <div className="text-xs text-slate-400 mb-2">Services Overview</div>
          <div className="grid grid-cols-4 gap-1">
            {cloud.services?.slice(0, 12).map((service, index) => {
              const ServiceIcon = getServiceIcon(service.type);
              return (
                <div
                  key={service.name}
                  className="w-full h-6 bg-cyan-500/20 rounded border border-cyan-500/30 flex items-center justify-center"
                  title={service.name}
                >
                  <ServiceIcon className="w-3 h-3 text-cyan-300" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}