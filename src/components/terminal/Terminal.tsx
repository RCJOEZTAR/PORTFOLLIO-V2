import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal as TerminalIcon } from 'lucide-react';
import Typewriter from 'typewriter-effect';
import { smoothScrollTo } from '../../lib/scroll';

interface Command {
  command: string;
  output: React.ReactNode;
}

const Terminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Command[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isFocused, setIsFocused] = useState(false);
  const [isTyping, setIsTyping] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    let output: React.ReactNode = '';

    switch (trimmedCmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-gray-300">
            <p>Available commands:</p>
            <div className="grid grid-cols-[100px_1fr] gap-2">
              <span className="text-primary">projects</span>
              <span>View portfolio projects</span>
              <span className="text-primary">skills</span>
              <span>List technical skills</span>
              <span className="text-primary">about</span>
              <span>Learn more about RC</span>
              <span className="text-primary">contact</span>
              <span>Get contact information</span>
              <span className="text-primary">clear</span>
              <span>Clear terminal history</span>
            </div>
          </div>
        );
        break;
      case 'projects':
        output = 'Navigating to Portfolio...';
        setTimeout(() => navigate('/portfolio'), 500);
        break;
      case 'skills':
        output = 'Navigating to Skills...';
        setTimeout(() => navigate('/skills'), 500);
        break;
      case 'about':
        output = 'Navigating to About...';
        setTimeout(() => navigate('/about'), 500);
        break;
      case 'contact':
        output = 'Navigating to Contact...';
        setTimeout(() => navigate('/contact'), 500);
        break;
      case 'clear':
        setHistory([]);
        return;
      case '':
        output = '';
        break;
      default:
        output = (
          <span className="text-red-500">
            Command not found: {trimmedCmd}. Type <span className="text-primary">help</span> for available commands.
          </span>
        );
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  useEffect(() => {
    if (!isTyping) {
      // Automatically focus input when typing animation completes
      // Small timeout ensures the disabled attribute has been removed
      const timeout = setTimeout(() => {
        inputRef.current?.focus();
      }, 10);
      return () => clearTimeout(timeout);
    }
  }, [isTyping]);

  useEffect(() => {
    // Use our custom smooth scroll for consistent 500ms duration
    if (containerRef.current && endRef.current) {
      const container = containerRef.current;
      const targetPosition = container.scrollHeight;
      smoothScrollTo(container, targetPosition, 500);
    }
  }, [history]);

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 terminal-interactive" onClick={() => inputRef.current?.focus()}>
      <div className="bg-black/80 backdrop-blur-sm rounded-lg shadow-2xl overflow-hidden border border-gray-800 box-glow">
        <div className="flex items-center px-4 py-2 bg-gray-900/50 border-b border-gray-800">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
        </div>
        <div className="ml-4 flex items-center text-xs text-gray-400 font-mono">
          <TerminalIcon size={12} className="mr-2" />
          rc@portfolio:~
        </div>
      </div>

      <div 
        ref={containerRef}
        className="p-4 font-mono text-sm h-[400px] overflow-y-auto scroll-smooth" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`space-y-1 mb-4 text-gray-400 ${!isTyping ? 'typing-done' : ''}`}>
          <Typewriter
            onInit={(typewriter) => {
              typewriter
                .typeString('Welcome to RC Portfolio Terminal v1.0.0')
                .pauseFor(500)
                .typeString('<br />Type <span class="text-primary">help</span> to see available commands.')
                .callFunction(() => setIsTyping(false))
                .start();
            }}
            options={{
              delay: 40,
              cursor: '█',
            }}
          />
        </div>

        {history.map((item, index) => (
          <div key={index} className="mb-2">
            <div className="flex items-center text-gray-400">
              <span className="text-green-500 mr-2">➜</span>
              <span className="text-primary mr-2">~</span>
              <span>{item.command}</span>
            </div>
            {item.output && <div className="ml-6 mt-1 mb-2">{item.output}</div>}
          </div>
        ))}

        <form 
          onSubmit={handleSubmit} 
          className={`flex items-center transition-opacity duration-500 ${isTyping ? 'opacity-0' : 'opacity-100'}`}
        >
          <span className="text-green-500 mr-2">➜</span>
          <span className="text-primary mr-2">~</span>
          
          <div className="relative flex-1 flex items-center">
            {/* Visual representation with block cursor */}
            <span className="whitespace-pre">{input}</span>
            {/* Blinking cursor always visible and animating */}
            <span className="text-primary animate-blink">█</span>
            
            {/* Invisible real input */}
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-text bg-transparent border-none outline-none caret-transparent"
              autoFocus={!isTyping}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              disabled={isTyping}
            />
          </div>
        </form>
        <div ref={endRef} />
      </div>
      </div>
    </div>
  );
};

export default Terminal;
