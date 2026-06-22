"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Search,
  Shield,
  Database,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export default function Home() {

  const markets = {
    eth: {
      question: "Will ETH reach $10,000 before Dec 31, 2026?",
      rules: "Market resolves YES if Ethereum trades at or above $10,000 before Dec 31, 2026.",
      verdict: "UNCLEAR",
      confidence: 60,
      color: "yellow",
      reasoning: "Available evidence is insufficient to conclude ETH will reach $10,000 before the deadline.",
      rulesAgent: "Price threshold identified.",
      evidenceAgent: "Current ETH price significantly below target.",
      edgeAgent: "Future price movement uncertain."
    },
    fed: {
      question: "Will the Fed cut interest rates at the June 2025 FOMC meeting?",
      rules: "Market resolves YES only if the Fed lowers rates.",
      verdict: "NO",
      confidence: 95,
      color: "red",
      reasoning: "Federal Reserve did not announce a rate cut.",
      rulesAgent: "Resolution source verified.",
      evidenceAgent: "Official FOMC statement reviewed.",
      edgeAgent: "No conflicting interpretation found."
    },
    btc: {
      question: "Will BTC reach $200,000 before Dec 2027?",
      rules: "Market resolves YES if BTC trades above $200k.",
      verdict: "YES",
      confidence: 85,
      color: "green",
      reasoning: "Institutional adoption supports a bullish outcome.",
      rulesAgent: "Threshold clearly defined.",
      evidenceAgent: "Strong long-term adoption indicators.",
      edgeAgent: "Volatility remains a risk."
    }
  };

  const [selectedMarket, setSelectedMarket] =
    useState<keyof typeof markets>("eth");

  const market = markets[selectedMarket];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Background */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,#2563eb22,transparent_60%)] pointer-events-none" />

      {/* HERO */}
      <section className="px-6 pt-24 pb-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 border border-blue-500/30 rounded-full px-4 py-2 text-blue-300 text-sm">
            <Database size={16} />
            Built on 0G
          </div>

          <h1 className="mt-8 text-5xl md:text-7xl font-bold">
            AI-Powered
            <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Market Resolution
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-gray-400 text-lg">
            Multi-agent AI debate system for prediction market resolution.
            Analyze evidence, debate edge cases, generate verdicts, and store
            everything on 0G.
          </p>
        </div>
      </section>

      {/* DASHBOARD */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">

          {/* LEFT */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-bold mb-4">
              Market Input
            </h2>

            <div className="space-y-4">
              <select
                value={selectedMarket}
                onChange={(e) =>
                  setSelectedMarket(e.target.value as keyof typeof markets)
                }
                className="
                  w-full
                  bg-zinc-900
                  text-white
                  border
                  border-zinc-700
                  rounded-xl
                  p-3
                  focus:outline-none
                  focus:border-blue-500
                  focus:ring-2
                  focus:ring-blue-500/20
                "
              >
                <option value="eth">ETH $10k</option>
                <option value="fed">Fed Rate Cut</option>
                <option value="btc">BTC $200k</option>
              </select>

              <input
                className="w-full bg-black/40 border border-white/10 rounded-xl p-3"
                value={market.question}
                readOnly
              />

              <textarea
                className="w-full bg-black/40 border border-white/10 rounded-xl p-3 h-40"
                readOnly
                value={market.rules}
              />

              <button className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 p-3 font-semibold">
                Run Assessment
              </button>
            </div>
          </div>

          {/* CENTER */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-bold mb-6">
              Live Agent Debate
            </h2>

            <AgentCard
              icon={<Shield size={22} />}
              title="Rules Analyst"
              status={market.rulesAgent}
            />

            <AgentCard
              icon={<Search size={22} />}
              title="Evidence Assessor"
              status={market.evidenceAgent}
            />

            <AgentCard
              icon={<Brain size={22} />}
              title="Edge Case Finder"
              status={market.edgeAgent}
            />
          </div>

          {/* RIGHT */}
          <div
            className={`rounded-3xl p-6 border ${market.color === "green"
              ? "border-green-500/30 bg-green-500/10"
              : market.color === "red"
                ? "border-red-500/30 bg-red-500/10"
                : "border-yellow-500/30 bg-yellow-500/10"
              }`}
          >
            <h2 className="text-xl font-bold mb-6">
              Verdict Engine
            </h2>

            <div
              className={`text-sm ${market.color === "green"
                ? "text-green-400"
                : market.color === "red"
                  ? "text-red-400"
                  : "text-yellow-400"
                }`}
            >
              VERDICT
            </div>

            <div className="mt-4 text-6xl font-bold">
              {market.verdict}
            </div>

            <div className="mt-2 text-gray-300">
              Confidence: {market.confidence}%
            </div>

            <div className="mt-6 text-gray-400">
              {market.reasoning}
            </div>
          </div>
        </div>
      </section>

      {/* PIPELINE */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-center text-4xl font-bold">
            Resolution Pipeline
          </h2>

          <div className="flex flex-wrap justify-center items-center gap-4 mt-16">

            <Pipeline title="Question" />
            <ArrowRight />
            <Pipeline title="Search" />
            <ArrowRight />
            <Pipeline title="Debate" />
            <ArrowRight />
            <Pipeline title="Judge" />
            <ArrowRight />
            <Pipeline title="Evidence Graph" />
            <ArrowRight />
            <Pipeline title="0G Storage" />

          </div>
        </div>
      </section>

      {/* EXAMPLES */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-center text-4xl font-bold">
            Example Assessments
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-12">

            <ExampleCard
              title="ETH $10k"
              verdict="UNCLEAR"
            />

            <ExampleCard
              title="Fed Rate Cut"
              verdict="NO"
            />

            <ExampleCard
              title="BTC $200k"
              verdict="YES"
            />

          </div>
        </div>
      </section>

      {/* 0G */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center">

          <Database
            size={60}
            className="mx-auto text-blue-400"
          />

          <h2 className="mt-6 text-4xl font-bold">
            0G Verification Layer
          </h2>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">

            <div className="text-left space-y-4">

              <div>
                Root Hash:
                <div className="text-blue-400">
                  0x8ab3f9e71f02...
                </div>
              </div>

              <div>
                Transaction:
                <div className="text-blue-400">
                  0x71aa4bcf90...
                </div>
              </div>

              <div className="flex items-center gap-2 text-green-400">
                <CheckCircle size={18} />
                Verified
              </div>

            </div>

          </div>

        </div>
      </section>
      {/* DEMO NOTICE */}
      <section className="px-6 py-16 border-t border-white/10">
        <div className="max-w-5xl mx-auto rounded-3xl border border-blue-500/20 bg-blue-500/5 p-8">

          <h2 className="text-2xl font-bold mb-4">
            🚧 Demo Version
          </h2>

          <p className="text-gray-300 leading-relaxed">
            This frontend demonstrates the user experience of the AI-powered
            Market Resolution System.
          </p>

          <div className="mt-6 space-y-2 text-gray-400">
            <div>• Search and verify evidence</div>
            <div>• Debate resolution edge cases</div>
            <div>• Generate confidence-weighted verdicts</div>
            <div>• Build an evidence graph</div>
            <div>• Store reasoning artifacts on 0G for verification</div>
          </div>

          <p className="mt-6 text-gray-400">
            For judging purposes, this demo showcases representative market
            assessments and the intended workflow. The underlying multi-agent
            resolution engine has been developed separately and can be integrated
            directly into this interface in future iterations.
          </p>

        </div>
      </section>
    </main>
  );
}

function AgentCard({
  icon,
  title,
  status,
}: {
  icon: React.ReactNode;
  title: string;
  status: string;
}) {
  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{
        repeat: Infinity,
        duration: 3,
      }}
      className="mb-4 rounded-2xl border border-white/10 p-4"
    >
      <div className="flex items-center gap-3">
        {icon}
        <div className="font-semibold">
          {title}
        </div>
      </div>

      <div className="text-gray-400 text-sm mt-2">
        {status}
      </div>
    </motion.div>
  );
}

function Pipeline({
  title,
}: {
  title: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-5 py-3">
      {title}
    </div>
  );
}

function ExampleCard({
  title,
  verdict,
}: {
  title: string;
  verdict: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="font-semibold">
        {title}
      </div>

      <div className="mt-4 text-3xl font-bold">
        {verdict}
      </div>
    </div>
  );
}