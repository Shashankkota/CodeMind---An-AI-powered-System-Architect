
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileCode, Layers, Download, Loader2, ChevronRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export default function FrontendPanel({ project }) {
  const frontend = project.frontend_components;

  const exportStructure = () => {
    if (!frontend) return;
    
    const structure = {
      project_name: project.name,
      pages: frontend.pages || [],
      components: frontend.components || []
    };

    const blob = new Blob([JSON.stringify(structure, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.replace(/\s+/g, '_')}_frontend_structure.json`;
    a.click();
  };

  if (!frontend) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-neon mx-auto mb-4" />
          <p className="text-slate-400">Generating component architecture...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Component Architecture</h3>
        <Button
          onClick={exportStructure}
          size="sm"
          className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
        >
          <Download className="w-4 h-4 mr-2" />
          Export Structure
        </Button>
      </div>

      {/* Pages */}
      {frontend.pages && frontend.pages.length > 0 && (
        <div>
          <h4 className="text-md font-semibold text-slate-300 mb-3">Pages</h4>
          <div className="space-y-3">
            {frontend.pages.map((page, index) => (
              <motion.div
                key={page.name}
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
                            <FileCode className="w-4 h-4 text-neon" />
                            <div>
                              <span className="font-medium text-white">{page.name}</span>
                              <p className="text-sm text-slate-400">{page.path}</p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-data-[state=open]:rotate-90 transition-transform" />
                        </div>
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
                        <CardContent className="p-4">
                          <p className="text-sm text-slate-300 mb-3">{page.description}</p>
                          {page.components && page.components.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium text-slate-400 mb-2">Used Components:</h5>
                              <div className="flex flex-wrap gap-2">
                                {page.components.map((comp, i) => (
                                  <Badge key={i} variant="outline" className="text-xs">
                                    {comp}
                                  </Badge>
                                ))}
                              </div>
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
      )}

      {/* Components */}
      {frontend.components && frontend.components.length > 0 && (
        <div>
          <h4 className="text-md font-semibold text-slate-300 mb-3">Components</h4>
          <div className="space-y-3">
            {frontend.components.map((component, index) => (
              <motion.div
                key={component.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (frontend.pages?.length || 0) * 0.05 + index * 0.05 }}
              >
                <Collapsible>
                  <CollapsibleTrigger asChild>
                    <Card className="glass-card border-slate-700/30 cursor-pointer hover:border-slate-600/50 transition-colors group">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Layers className="w-4 h-4 text-purple-400" />
                            <div>
                              <span className="font-medium text-white">{component.name}</span>
                              <Badge variant="outline" className="ml-2 text-xs">
                                {component.type}
                              </Badge>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 group-data-[state=open]:rotate-90 transition-transform" />
                        </div>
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
                        <CardContent className="p-4 space-y-3">
                          <p className="text-sm text-slate-300">{component.description}</p>
                          
                          {component.props && component.props.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium text-slate-400 mb-2">Props:</h5>
                              <div className="flex flex-wrap gap-2">
                                {component.props.map((prop, i) => (
                                  <Badge key={i} variant="outline" className="text-xs font-mono">
                                    {prop}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {component.children && component.children.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium text-slate-400 mb-2">Child Components:</h5>
                              <div className="flex flex-wrap gap-2">
                                {component.children.map((child, i) => (
                                  <Badge key={i} variant="outline" className="text-xs">
                                    {child}
                                  </Badge>
                                ))}
                              </div>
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
      )}
    </div>
  );
}
