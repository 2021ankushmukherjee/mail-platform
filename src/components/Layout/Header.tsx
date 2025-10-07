// Example snippet for Header hamburger button
import React from "react";

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => (
  <header className="sticky top-0 z-20 bg-white border-b border-gray-200 flex items-center px-4 py-3 shadow-sm lg:hidden">
    <button
      className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
      onClick={onMenuClick}
      aria-label="Open sidebar"
    >
      {/* Simple hamburger icon */}
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
    <h1 className="ml-4 text-xl font-semibold text-gray-900">YourMail</h1>
  </header>
);