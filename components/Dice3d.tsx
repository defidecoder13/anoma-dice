import React, { Dispatch, SetStateAction, useState, useEffect } from "react";
import "./Dice3D.css";

interface Dice3DProps {
  onRollComplete: (result: number) => void;
  account: string | null;
  setResultMessage: Dispatch<SetStateAction<string>>;
}

const Dice3D: React.FC<Dice3DProps> = ({
  onRollComplete,
  account,
  setResultMessage,
}) => {
  const [isRolling, setIsRolling] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const playSound = () => {
    if (isClient && typeof window !== "undefined") {
      try {
        const audio = new Audio("/dice.wav"); // Path from `public` folder
        audio.play();
      } catch (error) {
        console.error("Error playing sound:", error);
      }
    }
  };

  const rollDice = () => {
    playSound();
    setIsRolling(true);
    setResult(null);
    setResultMessage("");

    setTimeout(() => {
      const roll = Math.floor(Math.random() * 6) + 1;
      setResult(roll);
      onRollComplete(roll);
      setIsRolling(false);
    }, 3000);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="dice-container">
        <div
          className={`dice ${isRolling ? "rolling" : ""}`}
          onClick={rollDice}
        >
          <div className="face front text-black">{result}</div>
          <div className="face back text-black">{result}</div>
          <div className="face left text-black">{result}</div>
          <div className="face right text-black">{result}</div>
          <div className="face top text-black">{result}</div>
          <div className="face bottom text-black">{result}</div>
        </div>
      </div>
      <button
        onClick={rollDice}
        className="mt-4 bg-red-300 border-2 border-black transition-all duration-200 delay-75 text-white px-6 py-3 rounded-lg text-xl hover:bg-red-400 cursor-pointer disabled:cursor-not-allowed disabled:bg-rose-300"
        disabled={!account}
      >
        Roll Dice
      </button>
    </div>
  );
};

export default Dice3D;
