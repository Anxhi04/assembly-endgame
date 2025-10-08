import './App.css';
import Header from './components/Header';
import React from 'react';
import { languages } from './components/languages';
import Language from './components/Language';

function AssemblyEndgame() {
  // const [gameState, setGameState] = React.useState("playing");
  const [currentWord, setCurrentWord] = React.useState("react");
  function wordtobefound() {
    const word = [...currentWord.toUpperCase()];
    word.map((letter)=> console.log(letter))
    return(
       word.map((letter)=>{
       return <span>{letter}</span>     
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
      
    </div>
  )
}

export default AssemblyEndgame;
