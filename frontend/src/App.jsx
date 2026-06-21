import React from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';

export default function App() {
  return (
    <div className="w-screen h-screen bg-neumorphic-bgDark p-4 lg:p-8 flex flex-col lg:flex-row gap-6 lg:gap-8 overflow-y-auto lg:overflow-hidden select-none">
      {/* Sidebar - Panel d'upload */}
      <Sidebar />
      
      {/* Interface Principale de Chat */}
      <ChatWindow />
    </div>
  );
}