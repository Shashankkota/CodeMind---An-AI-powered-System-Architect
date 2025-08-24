
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Lock, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const methodColors = {
  GET: "bg-green-500/20 text-green-400 border-green-500/30",
  POST: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  PUT: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  DELETE: "bg-red-500/20 text-red-400 border-red-500/30",
  PATCH: "bg-purple-500/20 text-purple-400 border-purple-500/30"
};

export default function APIPanel({ project }) {
  const api = project.api_design;

  const exportOpenAPI = () => {
    if (!api) return;
    
    const openApiSpec = {
      openapi: "3.0.0",
      info: {
        title: `${project.name} API`,
        version: "1.0.0",
        description: project.description
      },
      servers: [
        { url: api.base_url || "https://api.example.com" }
      ],
      paths: {}
    };

    api.endpoints?.forEach(endpoint => {
      if (!openApiSpec.paths[endpoint.path]) {
        openApiSpec.paths[endpoint.path] = {};
      }
      
      openApiSpec.paths[endpoint.path][endpoint.method.toLowerCase()] = {
        summary: endpoint.description,
        responses: {
          "200": {
            description: "Success",
            content: {
              "application/json": {
                example: endpoint.response_example
              }
            }
          }
        }
      };
      
      if (endpoint.request_body) {
        openApiSpec.paths[endpoint.path][endpoint.method.toLowerCase()].requestBody = {
          content: {
            "application/json": {
              example: endpoint.request_body
            }
          }
        };
      }
    });

    const blob = new Blob([JSON.stringify(openApiSpec, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.replace(/\s+/g, '_')}_openapi.json`;
    a.click();
  };

  if (!api) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-neon mx-auto mb-4" />
          <p className="text-slate-400">Generating API design...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">API Endpoints</h3>
          <p className="text-sm text-slate-400">{api.base_url}</p>
        </div>
        <Button
          onClick={exportOpenAPI}
          size="sm"
          className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700"
        >
          <Download className="w-4 h-4 mr-2" />
          Export OpenAPI
        </Button>
      </div>

      {api.authentication && (
        <Card className="glass-card border-slate-700/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-slate-300">
              <Lock className="w-4 h-4 text-yellow-400" />
              <span className="font-medium">Authentication:</span>
              <span>{api.authentication}</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {api.endpoints?.map((endpoint, index) => (
          <motion.div
            key={`${endpoint.method}-${endpoint.path}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Collapsible>
              <CollapsibleTrigger asChild>
                <Card className="glass-card border-slate-700/30 cursor-pointer hover:border-slate-600/50 transition-colors group">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge className={methodColors[endpoint.method]}>
                          {endpoint.method}
                        </Badge>
                        <code className="text-sm font-mono text-white">{endpoint.path}</code>
                        {endpoint.auth_required && (
                          <Lock className="w-3 h-3 text-yellow-400" />
                        )}
                      </div>
                      <Globe className="w-4 h-4 text-slate-400 group-data-[state=open]:rotate-90 transition-transform" />
                    </div>
                    <p className="text-sm text-slate-400 mt-2">{endpoint.description}</p>
                  </CardContent>
                </Card>
              </CollapsibleTrigger>
              
              <AnimatePresence>
              <CollapsibleContent>
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <Card className="glass-card border-slate-700/30 mt-2 ml-4">
                    <CardContent className="p-4 space-y-4">
                      {endpoint.parameters && endpoint.parameters.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold text-slate-300 mb-2">Parameters</h4>
                          <div className="space-y-1">
                            {endpoint.parameters.map((param, i) => (
                              <div key={i} className="text-xs text-slate-400 font-mono">
                                {JSON.stringify(param, null, 2)}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {endpoint.request_body && (
                        <div>
                          <h4 className="text-sm font-semibold text-slate-300 mb-2">Request Body</h4>
                          <pre className="text-xs text-slate-400 bg-slate-900/50 p-3 rounded-lg overflow-x-auto">
                            {JSON.stringify(endpoint.request_body, null, 2)}
                          </pre>
                        </div>
                      )}

                      {endpoint.response_example && (
                        <div>
                          <h4 className="text-sm font-semibold text-slate-300 mb-2">Response Example</h4>
                          <pre className="text-xs text-slate-400 bg-slate-900/50 p-3 rounded-lg overflow-x-auto">
                            {JSON.stringify(endpoint.response_example, null, 2)}
                          </pre>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </CollapsibleContent>
              </AnimatePresence>
            </Collapsible>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
