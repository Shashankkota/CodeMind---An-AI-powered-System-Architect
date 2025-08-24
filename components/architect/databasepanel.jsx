import React, { useState } from "react";
import { motion } from "framer-motion";
import { Table, Key, Link, Download, Loader2, ZoomIn, ZoomOut, Move } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DatabasePanel({ project }) {
  const schema = project.database_schema;
  const [zoomLevel, setZoomLevel] = useState(1);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const exportSQL = () => {
    if (!schema || !schema.tables) return;
    
    let sql = "-- Generated Database Schema\n\n";
    
    schema.tables.forEach(table => {
      sql += `CREATE TABLE ${table.name} (\n`;
      table.columns.forEach((column, index) => {
        sql += `  ${column.name} ${column.type}`;
        if (column.constraints) sql += ` ${column.constraints}`;
        if (index < table.columns.length - 1) sql += ",";
        sql += `\n`;
      });
      sql += `);\n\n`;
      
      // Add comments
      sql += `COMMENT ON TABLE ${table.name} IS '${table.description}';\n`;
      table.columns.forEach(column => {
        if (column.description) {
          sql += `COMMENT ON COLUMN ${table.name}.${column.name} IS '${column.description}';\n`;
        }
      });
      sql += "\n";
    });

    const blob = new Blob([sql], { type: 'text/sql' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.replace(/\s+/g, '_')}_schema.sql`;
    a.click();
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

  if (!schema) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-neon mx-auto mb-4" />
          <p className="text-slate-400">Generating database schema...</p>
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
          onClick={exportSQL}
          size="sm"
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
        >
          <Download className="w-4 h-4 mr-2" />
          Export SQL
        </Button>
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
            {/* Draw relationships */}
            {schema.tables?.map((table, tableIndex) => 
              table.relationships?.map((rel, relIndex) => {
                const sourceIndex = tableIndex;
                const targetIndex = schema.tables.findIndex(t => t.name === rel.target_table);
                if (targetIndex === -1) return null;
                
                const sourceX = (sourceIndex % 3) * 350 + 175;
                const sourceY = Math.floor(sourceIndex / 3) * 300 + 150;
                const targetX = (targetIndex % 3) * 350 + 175;
                const targetY = Math.floor(targetIndex / 3) * 300 + 150;
                
                return (
                  <motion.path
                    key={`${table.name}-${rel.target_table}-${relIndex}`}
                    d={`M ${sourceX} ${sourceY} Q ${(sourceX + targetX) / 2} ${sourceY - 50} ${targetX} ${targetY}`}
                    stroke="#a855f7"
                    strokeWidth="2"
                    fill="none"
                    markerEnd="url(#arrowhead)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: tableIndex * 0.2 }}
                  />
                );
              })
            )}
            
            {/* Arrow marker */}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="10"
                refY="3.5"
                orient="auto"
              >
                <polygon
                  points="0 0, 10 3.5, 0 7"
                  fill="#a855f7"
                />
              </marker>
            </defs>
          </svg>

          {/* Tables */}
          <div className="relative p-8">
            {schema.tables?.map((table, index) => {
              const x = (index % 3) * 350;
              const y = Math.floor(index / 3) * 300;
              
              return (
                <motion.div
                  key={table.name}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="absolute pointer-events-auto"
                  style={{ left: x, top: y }}
                >
                  <Card className="glass-card border-slate-700/30 w-80 shadow-lg hover:shadow-xl transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-white">
                        <Table className="w-5 h-5 text-neon" />
                        {table.name}
                      </CardTitle>
                      <p className="text-sm text-slate-400">{table.description}</p>
                    </CardHeader>
                    <CardContent className="max-h-64 overflow-y-auto">
                      <div className="space-y-2">
                        {table.columns?.map((column, colIndex) => (
                          <motion.div
                            key={column.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 + colIndex * 0.05 }}
                            className="flex items-center justify-between p-2 bg-slate-800/30 rounded-lg hover:bg-slate-700/30 transition-colors"
                          >
                            <div className="flex items-center gap-2">
                              {column.constraints?.includes('PRIMARY KEY') && (
                                <Key className="w-3 h-3 text-yellow-400" />
                              )}
                              {column.constraints?.includes('FOREIGN KEY') && (
                                <Link className="w-3 h-3 text-blue-400" />
                              )}
                              <span className="font-mono text-white text-sm">{column.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {column.type}
                              </Badge>
                            </div>
                          </motion.div>
                        ))}
                      </div>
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
          <div className="text-xs text-slate-400 mb-2">Schema Overview</div>
          <div className="grid grid-cols-3 gap-1">
            {schema.tables?.slice(0, 9).map((table, index) => (
              <div
                key={table.name}
                className="w-full h-6 bg-purple-500/20 rounded border border-purple-500/30 flex items-center justify-center"
              >
                <div className="text-xs text-purple-300 truncate px-1">
                  {table.name.substring(0, 8)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}