import './App.css'
import { useGame } from "./hooks/useGame";
import { upgrades } from "./data/upgrades";
import ScoreDisplay from "./components/ScoreDisplay";
import ClickButton from "./components/ClickButton";
import UpgradeShop from "./components/UpgradeShop";
import Bucket from "./components/Bucket.jsx";



function App() {
  const { score, click, buy, totalScore, getCost } = useGame();

  return (
      <main>
        <div className="cow-row">
            <ClickButton className="click-button" onClick={click} />
            <Bucket className="bucket" totalScore={totalScore} />
        </div>
        <ScoreDisplay score={score} />
        <h2>Upgrades</h2>
        <UpgradeShop upgrades={upgrades} score={score} onBuy={buy} getCost={ getCost } />
      </main>
  );
}

export default App
