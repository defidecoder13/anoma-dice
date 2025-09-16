"use client";

import dynamic from 'next/dynamic';
import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { BsTwitterX } from "react-icons/bs";

// Import components dynamically with no SSR
const Dice3D = dynamic(() => import("../components/Dice3d"), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center">
      <div className="dice-container">
        <div className="dice">
          <div className="face front text-black">1</div>
        </div>
      </div>
      <button disabled className="mt-4 bg-red-300 border-2 border-black text-white px-6 py-3 rounded-lg text-xl cursor-not-allowed disabled:bg-rose-300">
        Roll Dice
      </button>
    </div>
  ),
});

const WalletConnect = dynamic(() => import("../components/ConnectWallet"), {
  ssr: false,
  loading: () => (
    <div className="mb-6 z-[100]">
      <div className="flex flex-col items-center">
        <p className="text-xl text-black">Loading wallet...</p>
      </div>
    </div>
  ),
});

const DiceGame = () => {
  const [account, setAccount] = useState<string | null>(null);
  const [selectedNumber, setSelectedNumber] = useState<number | null>(1);
  const [diceRoll, setDiceRoll] = useState<number | null>(null);
  const [resultMessage, setResultMessage] = useState<string>("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSelectNumber = (number: number) => {
    setSelectedNumber(number);
  };

  const playSound = () => {
    if (isClient && typeof window !== "undefined") {
      try {
        const audio = new Audio("/yay.wav"); // Path from `public` folder
        audio.play();
      } catch (error) {
        console.error("Error playing sound:", error);
      }
    }
  };
  const playOpsSound = () => {
    if (isClient && typeof window !== "undefined") {
      try {
        const audio = new Audio("/ops.wav"); // Path from `public` folder
        audio.play();
      } catch (error) {
        console.error("Error playing sound:", error);
      }
    }
  };

  const shootRealisticCofetti = () => {
    const count = 200;
    const defaults = {
      origin: { x: 0.5, y: 0.5 },
    };

    function fire(particleRatio: number, opts: object) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  const handleRollComplete = (roll: number) => {
    setDiceRoll(roll);
    if (roll === selectedNumber) {
      setResultMessage("🎉 You win!");
      shootRealisticCofetti();
      playSound();
    } else {
      setResultMessage("😭Better luck next time!😭");
      playOpsSound();
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-pink-500 via-pink-600 to-pink-500 text-white relative">
      {/* Wallet Connect */}
      <img src={"Anoma.jpeg"} className="absolute h-full w-full" />

      <WalletConnect setAccount={setAccount} account={account} />

      <div className="mt-6 z-[100]">
        <h3 className="text-2xl font-semibold mb-4 text-center text-black">
          Choose a number
        </h3>
        <div className="flex space-x-4 mb-6">
          {[1, 2, 3, 4, 5, 6].map((number) => (
            <button
              key={number}
              onClick={() => handleSelectNumber(number)}
              className={`px-6 py-3 rounded-lg text-xl transition-all duration-200 delay-75 cursor-pointer border-2 border-white text-black font-semibold ${
                selectedNumber === number
                  ? "bg-gray-500 text-white"
                  : "bg-gray-300"
              } hover:bg-orange- hover:text-white`}
            >
              {number}
            </button>
          ))}
        </div>

        <div className="mb-6 z-[100]">
          <Dice3D
            onRollComplete={handleRollComplete}
            account={account}
            setResultMessage={setResultMessage}
          />
        </div>

        {resultMessage && (
          <p className="mt-4 text-2xl font-semibold text-center">
            {resultMessage}
          </p>
        )}
      </div>
      <div className="z-20">
        <p className="text-white font-semibold text-center text-2xl p-15">
          Follow me if you like it
        </p>
        <div className="w-full flex items-center justify-center gap-5 text-black mt-2">
          <a
            href="https://x.com/ritwika_sasmal"
            target="_blank"
            className="text-2xl text-center"
          >
            <BsTwitterX />
          </a>
        </div>
      </div>
    </div>
  );
};

export default DiceGame;
