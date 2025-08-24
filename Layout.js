
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Code2, Brain, Zap, Command, MessageSquare, Home } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import CommandPalette from "./components/architect/CommandPalette";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: Home,
  },
  {
    title: "New Project",
    url: createPageUrl("NewProject"),
    icon: Zap,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [commandPalette, setCommandPalette] = useState(false);

  useEffect(() => {
    const handleKeydown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPalette(true);
      }
      if (e.key === 'Escape') {
        setCommandPalette(false);
      }
    };

    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, []);

  return (
    <SidebarProvider>
      <style>{`
        :root {
          --aurora-start: #667eea;
          --aurora-mid: #764ba2;
          --aurora-end: #f093fb;
          --neon-blue: #00d4ff;
          --neon-purple: #a855f7;
          --neon-cyan: #06b6d4;
          --glass-bg: rgba(15, 23, 42, 0.8);
          --glass-border: rgba(148, 163, 184, 0.1);
        }
        
        .aurora-bg {
          background: linear-gradient(135deg, var(--aurora-start) 0%, var(--aurora-mid) 50%, var(--aurora-end) 100%);
          background-size: 400% 400%;
          animation: aurora 15s ease infinite;
        }
        
        @keyframes aurora {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .glass-card {
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
        }
        
        .neon-glow {
          box-shadow: 0 0 20px var(--neon-blue), 0 0 40px var(--neon-blue);
        }
        
        .text-neon {
          color: var(--neon-blue);
          text-shadow: 0 0 10px var(--neon-blue);
        }
      `}</style>
      
      <div className="min-h-screen flex w-full aurora-bg">
        <Sidebar className="glass-card border-r border-slate-700/30">
          <SidebarHeader className="border-b border-slate-700/30 p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center neon-glow">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-white text-lg">CodeMind</h2>
                <p className="text-xs text-slate-400">AI System Architect</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-3">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-medium text-slate-400 uppercase tracking-wider px-3 py-2">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`hover:bg-slate-700/30 hover:text-neon transition-all duration-300 rounded-lg mb-1 ${
                          location.pathname === item.url ? 'bg-slate-700/50 text-neon' : 'text-slate-300'
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-3 py-3">
                          <item.icon className="w-4 h-4" />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-medium text-slate-400 uppercase tracking-wider px-3 py-2">
                Quick Actions
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <div className="px-3 py-2 space-y-2">
                  <button 
                    onClick={() => setCommandPalette(true)}
                    className="flex items-center gap-3 text-sm text-slate-400 hover:text-neon transition-colors duration-300 w-full text-left"
                  >
                    <Command className="w-4 h-4" />
                    <span>Command Palette</span>
                    <span className="ml-auto text-xs bg-slate-700/50 px-2 py-1 rounded">⌘K</span>
                  </button>
                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <MessageSquare className="w-4 h-4" />
                    <span>AI Assistant</span>
                    <span className="ml-auto w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  </div>
                </div>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-slate-700/30 p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-white text-sm truncate">Architect</p>
                <p className="text-xs text-slate-400 truncate">System Designer</p>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="glass-card border-b border-slate-700/30 px-6 py-4 md:hidden">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-slate-700/30 p-2 rounded-lg transition-colors duration-300 text-white" />
              <h1 className="text-xl font-semibold text-white">CodeMind</h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
        
        <CommandPalette isOpen={commandPalette} setIsOpen={setCommandPalette} />
      </div>
    </SidebarProvider>
  );
}
