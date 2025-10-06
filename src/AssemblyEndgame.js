import './App.css';
import Header from './components/Header';
import React from 'react';
import { languages } from './components/languages';
import Language from './components/Language';

function AssemblyEndgame() {
  // const [gameState, setGameState] = React.useState("playing");
  return (
    <div >
      <Header />
      <section className="game-status">
        <h2>You win</h2>
        <p>Well done!🥳 </p>
      </section>
      <section className="languages-container">
        {languages.map((language)=>(
           <Language 
          name={language.name}
          backgroundColor={language.backgroundColor}
          color={language.color}
          />
        ))}
      </section>
    </div>
  )
}

export default AssemblyEndgame;
