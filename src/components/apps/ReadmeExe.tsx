"use client";

import { BookOpen } from "lucide-react";

export function ReadmeExe() {
  return (
    <div className="readme-app">
      <header className="readme-header">
        <BookOpen size={24} aria-hidden="true" />
        <div>
          <p>404 OS Documentation</p>
          <h2>README.TXT</h2>
        </div>
      </header>

      <article className="readme-content">
        <h3>Welcome to 404 OS</h3>
        <p>
          This fictional desktop is built for wholesome distractions and absolutely no useful
          productivity claims.
        </p>

        <h3>Navigation</h3>
        <ul>
          <li>Double-click or tap an application icon to open it.</li>
          <li>Use the title bar to drag, minimize, maximize, restore, or close windows.</li>
          <li>Use the taskbar to restore open or minimized applications.</li>
          <li>Open the Start menu for the complete shortcut list.</li>
        </ul>

        <h3>Quick start</h3>
        <p>
          Try Diagnostics.exe for a fake system scan, Repair Shop.exe for entertainment, or
          Terminal.exe for command-line nonsense.
        </p>

        <h3>Fine print</h3>
        <p>No bad days are stored on this device. Progress and achievements may be saved locally.</p>
      </article>
    </div>
  );
}
