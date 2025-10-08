export default function Keyboard() {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    return(
        <div className="keyboard">
           { alphabet.map((letter)=>(
                 <button key={letter}>{letter}</button>
            ))}
        </div>
    )
}