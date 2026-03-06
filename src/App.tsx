import './styles/theme.css';
import './styles/layout.css';
import './styles/animations.css';
import './App.css';

import { TopBar } from './components/layout/TopBar';
import { LeftPanel } from './components/layout/LeftPanel';
import { MainView } from './components/layout/MainView';
import { BottomPanel } from './components/layout/BottomPanel';
import { Tutorial } from './components/tutorial/Tutorial';
import { ConflictCheck } from './components/panels/ConflictCheck';
import { useGameClock } from './hooks/useGameClock';

function App() {
  // Initialize game clock
  useGameClock();
  
  return (
    <div className="app-container">
      <TopBar />
      <LeftPanel />
      <MainView />
      <BottomPanel />
      
      {/* Modals */}
      <ConflictCheck />
      <Tutorial />
    </div>
  );
}

export default App;
