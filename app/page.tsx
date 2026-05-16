"use client";
import { useState } from "react";


export default function Home() {
    const [wallet, setWallet] = useState("");
    const [balance, setBalance] = useState("");
    const [loading, setLoading] = useState(false);

    async function fetchBalance() {
        try {
            setLoading(true);

            const response = await fetch(
                `https://eth-mainnet.g.alchemy.com/v2/${process.env.NEXT_PUBLIC_ALCHEMY_API_KEY}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        jsonrpc: "2.0",
                        method: "eth_getBalance",
                        params: [wallet, "latest"],
                        id: 1,
                    }),
                }
            );

            const data = await response.json();

            // Convert wei -> ETH
            const wei = parseInt(data.result, 16);
            const eth = wei / 1e18;

            setBalance(eth.toFixed(4));
        } catch (error) {
            console.error(error);
            setBalance("Error fetching balance");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="flex flex-col items-center justify-center min-h-screen gap-4">
            <h1 className="text-2xl font-bold">Crypto Wallet Checker</h1>

            <input
                type="text"
                placeholder="Enter wallet address"
                value={wallet}
                onChange={(e) => setWallet(e.target.value)}
                className="border p-2 rounded w-96"
                onKeyDown={(e) => {
                    if (e.key === "Enter" && wallet) {
                        fetchBalance();
                    }
                }}
            />

            <button
                disabled={!wallet || loading}
                onClick={fetchBalance}
                className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
            >
                {loading ? "Loading..." : "Search"}
            </button>

            {balance && (
                <div className="text-xl">
                    Balance: {balance} ETH
                </div>
            )}
        </main>
    );
}