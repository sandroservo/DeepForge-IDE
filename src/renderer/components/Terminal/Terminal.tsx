/**
 * Terminal Component - Integrated Terminal
 */

import React, { useEffect, useRef, useState } from 'react';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';

export const Terminal: React.FC = () => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<XTerm | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const [terminalId, setTerminalId] = useState<string>('');

  useEffect(() => {
    if (!terminalRef.current || xtermRef.current) return;

    // Criar instância do xterm
    const xterm = new XTerm({
      cursorBlink: true,
      fontSize: 14,
      fontFamily: 'Fira Code, Consolas, monospace',
      theme: {
        background: '#1e1e1e',
        foreground: '#cccccc',
        cursor: '#cccccc',
        black: '#000000',
        red: '#cd3131',
        green: '#0dbc79',
        yellow: '#e5e510',
        blue: '#2472c8',
        magenta: '#bc3fbc',
        cyan: '#11a8cd',
        white: '#e5e5e5',
        brightBlack: '#666666',
        brightRed: '#f14c4c',
        brightGreen: '#23d18b',
        brightYellow: '#f5f543',
        brightBlue: '#3b8eea',
        brightMagenta: '#d670d6',
        brightCyan: '#29b8db',
        brightWhite: '#e5e5e5',
      },
    });

    // Addon para ajustar tamanho
    const fitAddon = new FitAddon();
    xterm.loadAddon(fitAddon);

    // Montar terminal
    xterm.open(terminalRef.current);
    fitAddon.fit();

    xtermRef.current = xterm;
    fitAddonRef.current = fitAddon;

    // Criar terminal no backend
    if (window.deepforge) {
      window.deepforge.terminal
        .create({ cwd: process.cwd?.() || '/home' })
        .then((info) => {
          setTerminalId(info.id);
          xterm.writeln('DeepForge IDE Terminal');
          xterm.writeln('Type commands below:\n');
        })
        .catch((err) => {
          xterm.writeln(`Error creating terminal: ${err.message}`);
        });
    } else {
      xterm.writeln('⚠️ Terminal backend not available');
      xterm.writeln('Running in demo mode\n');
    }

    // Handle user input
    xterm.onData((data) => {
      if (terminalId && window.deepforge) {
        window.deepforge.terminal.write(terminalId, data);
      } else {
        // Demo mode - echo input
        xterm.write(data);
      }
    });

    // Resize on window resize
    const handleResize = () => {
      fitAddon.fit();
      if (terminalId && window.deepforge) {
        window.deepforge.terminal.resize(
          terminalId,
          xterm.cols,
          xterm.rows
        );
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (terminalId && window.deepforge) {
        window.deepforge.terminal.close(terminalId);
      }
      xterm.dispose();
    };
  }, []);

  return (
    <div className="terminal-wrapper">
      <div className="terminal-header">
        <span className="terminal-title">Terminal</span>
        <div className="terminal-actions">
          <button className="terminal-btn" title="New Terminal">
            +
          </button>
          <button className="terminal-btn" title="Split Terminal">
            ⚡
          </button>
          <button className="terminal-btn" title="Clear">
            🗑️
          </button>
        </div>
      </div>
      <div ref={terminalRef} className="terminal-container" />
    </div>
  );
};
