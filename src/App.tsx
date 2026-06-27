import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import BuildSteps from './components/BuildSteps';
import Materials from './components/Materials';
import CutList from './components/CutList';
import ProofAssets from './components/ProofAssets';
import Blockers from './components/Blockers';
import BuildLog from './components/BuildLog';
import ExportReport from './components/ExportReport';
import ManuscriptViewer from './components/ManuscriptViewer';
import StoryboardViewer from './components/StoryboardViewer';
import CostCalculator from './components/CostCalculator';
import { LayoutDashboard, CheckSquare, List, Scissors, Image as ImageIcon, AlertOctagon, BookOpen, Printer, FileText, Presentation, Calculator } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'steps', label: 'Build Steps', icon: CheckSquare },
    { id: 'materials', label: 'Materials', icon: List },
    { id: 'cost', label: 'Cost Calculator', icon: Calculator },
    { id: 'cutlist', label: 'Cut List', icon: Scissors },
    { id: 'proof', label: 'Proof Assets', icon: ImageIcon },
    { id: 'blockers', label: 'Blockers', icon: AlertOctagon },
    { id: 'log', label: 'Build Log', icon: BookOpen },
    { id: 'manuscript', label: 'PDF Manuscript', icon: FileText },
    { id: 'storyboard', label: 'Etsy Storyboard', icon: Presentation },
    { id: 'export', label: 'Export Report', icon: Printer },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-cream">
      {/* Sidebar Navigation */}
      <nav className="w-full md:w-64 bg-white border-r border-charcoal/10 flex-shrink-0 print:hidden">
        <div className="p-6 border-b border-charcoal/10">
          <h1 className="text-xl font-bold text-pasture-green leading-tight">PastureFrame</h1>
          <p className="text-xs text-charcoal/50 mt-1 uppercase tracking-wider font-semibold">Build Companion</p>
        </div>
        <div className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors
                  ${isActive 
                    ? 'bg-pasture-green text-white' 
                    : 'text-charcoal hover:bg-cream hover:text-pasture-green'
                  }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-charcoal/60'}`} />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'steps' && <BuildSteps />}
          {activeTab === 'materials' && <Materials />}
          {activeTab === 'cost' && <CostCalculator />}
          {activeTab === 'cutlist' && <CutList />}
          {activeTab === 'proof' && <ProofAssets />}
          {activeTab === 'blockers' && <Blockers />}
          {activeTab === 'log' && <BuildLog />}
          {activeTab === 'manuscript' && <ManuscriptViewer />}
          {activeTab === 'storyboard' && <StoryboardViewer />}
          {activeTab === 'export' && <ExportReport />}
        </div>
      </main>
    </div>
  );
}
