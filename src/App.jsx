import Board from './components/Board'
import PlayerSidebar from './components/PlayerSidebar'
import './App.css'

function App() {
  return (
    <div className="app-layout">
      <PlayerSidebar />
      <div className="main-content">
        <Board />
      </div>
    </div>
  )
}

export default App
