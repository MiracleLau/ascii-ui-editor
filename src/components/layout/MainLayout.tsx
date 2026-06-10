import type { ReactNode } from 'react';

export function MainLayout({ children }: { children: [ReactNode, ReactNode, ReactNode] }) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="w-56 bg-gray-900 border-r border-gray-700 overflow-y-auto flex-shrink-0">
        {children[0]}
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto">
          {children[1]}
        </div>
      </div>
      <div className="w-72 bg-gray-900 border-l border-gray-700 overflow-y-auto flex-shrink-0">
        {children[2]}
      </div>
    </div>
  );
}
