"use client";
import { useState } from "react";


export default function Home() {
  const [wallet, setWallets] = useState("");

    return (
      <main className="flex flex-col items-center justify-center min-h-screen gap-4">
        <h1>Crypto Wallet Checker</h1>
        <input
        type="text"
        placeholder="Enter your wallet address"
        value={wallet}
        onChange={(e) => setWallets(e.target.value)}
        className="border p-2 rounded"
        onKeyDown={(e) => {
            if (e.key === "Enter" && wallet) {
                console.log(wallet);
            }
        }}
        />

        <button id="button"
                disabled = {!wallet}
                className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
                onClick={() => console.log(wallet)}

        >
            Search
        </button>

      </main>
  );
}
