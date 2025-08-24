import React, { useState } from "react";
import { motion } from "framer-motion";
import { GripVertical, Maximize2, Minimize2 } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function SplitPaneLayout({ panels, isGenerating }) {
  const [sizes, setSizes] = useState([25, 25, 25, 25]);
  const [isResizing, setIsResizing] = useState(false);
  const [maximizedPanel, setMaximizedPanel] = useState(null);

  const handleResize = (index, delta) => {
    const newSizes = [...sizes];
    const nextIndex = index + 1;
    
    if (nextIndex < newSizes.length) {
      newSizes[index] += delta;
      newSizes[nextIndex] -= delta;
      
      // Prevent panels from getting too small
      if (newSizes[index] < 15) {
        newSizes[nextIndex] += newSizes[index] - 15;
        newSizes[index] = 15;
      }
      if (newSizes[nextIndex] < 15) {
        newSizes[index] += newSizes[nextIndex] - 15;
        newSizes[nextIndex] = 15;
      }
      
      setSizes(newSizes);
    }
  };

  const toggleMaximize = (index) => {
    if (maximizedPanel === index) {
      setMaximizedPanel(null);
    } else {
      setMaximizedPanel(index);
    }
  };

  if (maximizedPanel !== null) {
    return (
      <div className="h-full p-4">
        <Card className="glass-card border-slate-700/30 h-full flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-slate-700/30">
            <div className="flex items-center gap-3">
              {React.createElement(panels[maximizedPanel].icon, { 
                className: "w-5 h-5 text-neon" 
              })}
              <h3 className="font-semibold text-white">{panels[maximizedPanel].title}</h3>
            </div>
            <button
              onClick={() => setMaximizedPanel(null)}
              className="p-2 hover:bg-slate-700/30 rounded-lg transition-colors text-slate-400 hover:text-white"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-auto">
            {panels[maximizedPanel].component}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="h-full flex">
      {panels.map((panel, index) => (
        <div key={panel.id} style={{ width: `${sizes[index]}%` }} className="flex">
          <Card className="glass-card border-slate-700/30 flex-1 flex flex-col m-2">
            <div className="flex items-center justify-between p-4 border-b border-slate-700/30">
              <div className="flex items-center gap-3">
                {React.createElement(panel.icon, { 
                  className: "w-5 h-5 text-neon" 
                })}
                <h3 className="font-semibold text-white">{panel.title}</h3>
                {!panel.data && !isGenerating && (
                  <div className="w-2 h-2 bg-yellow-400 rounded-full" title="Not generated yet" />
                )}
                {panel.data && (
                  <div className="w-2 h-2 bg-green-400 rounded-full" title="Generated" />
                )}
              </div>
              <button
                onClick={() => toggleMaximize(index)}
                className="p-2 hover:bg-slate-700/30 rounded-lg transition-colors text-slate-400 hover:text-white"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-auto">
              {panel.component}
            </div>
          </Card>
          
          {index < panels.length - 1 && (
            <div
              className="w-1 bg-slate-700/30 cursor-col-resize flex items-center justify-center hover:bg-slate-600/50 transition-colors group"
              onMouseDown={(e) => {
                setIsResizing(true);
                const startX = e.clientX;
                const startSizes = [...sizes];
                
                const handleMouseMove = (e) => {
                  const deltaX = e.clientX - startX;
                  const containerWidth = e.target.closest('.h-full').offsetWidth;
                  const deltaPercent = (deltaX / containerWidth) * 100;
                  handleResize(index, deltaPercent);
                };
                
                const handleMouseUp = () => {
                  setIsResizing(false);
                  document.removeEventListener('mousemove', handleMouseMove);
                  document.removeEventListener('mouseup', handleMouseUp);
                };
                
                document.addEventListener('mousemove', handleMouseMove);
                document.addEventListener('mouseup', handleMouseUp);
              }}
            >
              <GripVertical className="w-3 h-3 text-slate-600 group-hover:text-slate-400" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}