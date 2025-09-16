import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { ethers } from "ethers";

const WalletConnect = ({
  account,
  setAccount,
}: {
  account: string | null;
  setAccount: Dispatch<SetStateAction<string | null>>;
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const connectWallet = async () => {
    if (typeof window !== "undefined" && typeof window.ethereum !== "undefined") {
      try {
        // Create a new provider using window.ethereum (MetaMask)
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.send("eth_requestAccounts", []);
        setAccount(accounts[0]);
      } catch (error) {
        console.error("Error connecting wallet:", error);
      }
    } else {
      alert("Please install MetaMask");
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
  };

  useEffect(() => {
    if (isClient && typeof window !== "undefined" && window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        setAccount(accounts[0] || null);
      };
      
      window.ethereum.on("accountsChanged", handleAccountsChanged);
      
      return () => {
        window.ethereum?.removeListener?.("accountsChanged", handleAccountsChanged);
      };
    }
  }, [isClient, setAccount]);

  return (
    <div className="mb-6 z-[100]">
      {account ? (
        <div className="flex flex-col items-center">
          <p className="text-xl">Connected: {account}</p>
          <button
            onClick={disconnectWallet}
            className="mt-4 bg-red-300 px-6 py-3 rounded-lg text-xl hover:bg-red-400 cursor-pointer text-black"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <p className="text-xl">Please connect your wallet</p>
          <button
            onClick={connectWallet}
            className="mt-4 bg-red-300  px-6 py-3 rounded-lg text-xl hover:bg-red-400 cursor-pointer text-black border-b-black"
          >
            Connect Wallet
          </button>
        </div>
      )}
    </div>
  );
};

export default WalletConnect;
