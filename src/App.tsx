import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useStudyStore } from './stores/useStudyStore';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard/Dashboard';
import { AIGeneratorModal } from './components/Generator/AIGeneratorModal';
import { StudyArena } from './components/Study/StudyArena';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

export const App: React.FC = () => {
  const activeView = useStudyStore((state) => state.activeView);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] selection:bg-[#0071e3] selection:text-white font-sans antialiased">
        <Navbar />

        <main>
          {activeView === 'dashboard' && <Dashboard />}
          {activeView === 'generator' && <AIGeneratorModal />}
          {activeView === 'arena' && <StudyArena />}
        </main>
      </div>
    </QueryClientProvider>
  );
};

export default App;
