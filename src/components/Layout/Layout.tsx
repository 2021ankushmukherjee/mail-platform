import React, { ReactNode, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { IMail } from "../../types/mail";

interface LayoutProps {
  children: ReactNode;
  selectedFolder: IMail["folder"];
  onFolderChange: (folder: IMail["folder"]) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, selectedFolder, onFolderChange }) => {
  // State to toggle sidebar on mobile
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar for desktop */}
      <aside className="hidden lg:flex lg:flex-shrink-0">
        <Sidebar selectedFolder={selectedFolder} onFolderChange={onFolderChange} />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-25"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />

          {/* Sidebar panel */}
          <aside className="relative flex w-64 flex-col bg-white border-r border-gray-200 shadow-xl">
            <Sidebar
              selectedFolder={selectedFolder}
              onFolderChange={(folder) => {
                onFolderChange(folder);
                setSidebarOpen(false);
              }}
            />
          </aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex flex-col flex-1 w-0 overflow-hidden">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          // Assume Header accepts onMenuClick to show hamburger on mobile
        />

        <main
          className="flex-1 relative overflow-auto focus:outline-none min-h-0"
          tabIndex={0}
          aria-label="Main content area"
        >
          {children}
        </main>
      </div>
    </div>
  );
};