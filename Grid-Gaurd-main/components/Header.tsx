
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 p-4 border-b border-gray-700 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
        <h1 className="text-xl font-bold text-white">GridGuard Live Dashboard</h1>
      </div>
      <div className="text-sm text-gray-400">Real-Time Monitoring</div>
    </header>
  );
};

export default Header;
