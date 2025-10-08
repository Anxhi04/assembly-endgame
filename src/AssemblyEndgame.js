import './App.css';
import Header from './components/Header';
import React from 'react';
import { languages } from './components/languages';
import Language from './components/Language';
import Keyboard from './components/Keyboard';

function AssemblyEndgame() {
  // const [gameState, setGameState] = React.useState("playing");
  const [currentWord, setCurrentWord] = React.useState("react");
  function wordtobefound() {
    const word = [...currentWord.toUpperCase()];
    return(
       word.map((letter, index)=>{
       return <span key={index}>{letter}</span>     
  }))
   
  }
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
          key={language.name}
          name={language.name}
          backgroundColor={language.backgroundColor}
          color={language.color}
          />
        ))}
      </section>
      <div className="word-to-be-found">
        {wordtobefound()}
      </div>
      <Keyboard />
      
    </div>
  )
}

export default AssemblyEndgame;
