import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useState } from "react";
import { useWriteContract } from "wagmi";

const GUESTBOOK_ABI = [
  {
    type: "function",
    name: "post",
    stateMutability: "nonpayable",
    inputs: [{ name: "message", type: "string" }],
    outputs: [],
  },
] as const;

const CONTRACT_ADDRESS =
  "0xC6CEdb94F7C2dA4A50CFEda0fEFAE792d5DAd70A" as `0x${string}`;

export default function App() {
  const [message, setMessage] = useState("");

  const write = useWriteContract();

  const handlePost = () => {
    if (!message.trim()) return;

    write.writeContract({
      abi: GUESTBOOK_ABI,
      address: CONTRACT_ADDRESS,
      functionName: "post",
      args: [message],
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          background: "white",
          borderRadius: "16px",
          padding: "2rem",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        <h1
          style={{
            marginTop: 0,
            marginBottom: "1rem",
          }}
        >
          Onchain Guestbook
        </h1>

        <p style={{ color: "#666" }}>
          Leave a message forever on Base Sepolia.
        </p>

        <ConnectButton />

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message..."
          rows={5}
          style={{
            width: "100%",
            marginTop: "1rem",
            padding: "1rem",
            borderRadius: "10px",
            border: "1px solid #ddd",
            resize: "none",
            fontSize: "16px",
          }}
        />

        <button
          onClick={handlePost}
          disabled={write.isPending}
          style={{
            marginTop: "1rem",
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {write.isPending ? "Signing..." : "Post Message"}
        </button>

        {write.data && (
          <div style={{ marginTop: "1rem" }}>
            <strong>TX Hash:</strong>
            <br />
            <code>{write.data}</code>
          </div>
        )}

        {write.error && (
          <p style={{ color: "red", marginTop: "1rem" }}>
            {write.error.message}
          </p>
        )}
      </div>
    </div>
  );
}

