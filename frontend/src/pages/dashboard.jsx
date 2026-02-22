import { useState } from "react";
import { motion } from "framer-motion";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { AlertTriangle, CheckCircle, XCircle, Trash2 } from "lucide-react";

export default function Dashboard() {

  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("burnoutHistory")) || []
  );

  if (history.length === 0) {
    return (
      <div className="min-h-screen pt-32 text-center text-gray-400">
        No assessments yet.
      </div>
    );
  }

  const latest = history[history.length - 1];

  const factorLabels = {
    anxiety_level: "Anxiety",
    self_esteem: "Self Esteem",
    mental_health_history: "MH History",
    depression: "Depression",
    sleep_quality: "Sleep",
    study_load: "Study Load",
    academic_performance: "Academics",
    social_support: "Social",
    peer_pressure: "Peer Pressure",
    bullying: "Bullying",
  };

  const radarData = Object.entries(latest.inputs).map(([key, value]) => ({
    name: factorLabels[key],
    value,
    fullMark: 10,
  }));

  const clearHistory = () => {
    localStorage.removeItem("burnoutHistory");
    setHistory([]);
  };

  const riskColor =
    latest.riskLevel === "low"
      ? "text-green-400"
      : latest.riskLevel === "medium"
      ? "text-yellow-400"
      : "text-red-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen pt-28 px-6 pb-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-cyan-400">Dashboard</h1>
            <p className="text-gray-400">
              {history.length} assessments recorded
            </p>
          </div>

          <button
            onClick={clearHistory}
            className="flex items-center gap-2 text-red-400 border border-red-500/40 px-4 py-2 rounded-lg hover:bg-red-500/10 transition"
          >
            <Trash2 size={16} /> Clear History
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">BURNOUT RISK</p>
            <div className={`text-3xl font-bold capitalize ${riskColor}`}>
              {latest.riskLevel}
            </div>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">RISK SCORE</p>
            <div className={`text-4xl font-bold ${riskColor}`}>
              {latest.riskScore}%
            </div>

            <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${latest.riskScore}%` }}
                transition={{ duration: 1 }}
                className={`h-full ${
                  latest.riskLevel === "low"
                    ? "bg-green-500"
                    : latest.riskLevel === "medium"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              />
            </div>
          </div>

          
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 text-center">
            <p className="text-gray-400 text-sm mb-2">LAST ASSESSED</p>
            <div className="font-semibold">
              {new Date(latest.date).toLocaleDateString()}
            </div>
            <div className="text-gray-400 text-sm">
              {new Date(latest.date).toLocaleTimeString()}
            </div>
          </div>
        </div>

    
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
            <h3 className="mb-4 font-semibold">Factor Radar</h3>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="name" stroke="#94a3b8" />
                <PolarRadiusAxis domain={[0, 10]} stroke="#94a3b8" />
                <Radar
                  dataKey="value"
                  stroke="#06b6d4"
                  fill="#06b6d4"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
            <h3 className="mb-4 font-semibold">Factor Breakdown</h3>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={radarData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" domain={[0, 10]} stroke="#94a3b8" />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#94a3b8"
                  width={100}
                />
                <Tooltip />
                <Bar dataKey="value" fill="#f59e0b" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
          <h3 className="mb-6 font-semibold">Assessment History</h3>

          {history
            .slice()
            .reverse()
            .map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-slate-800/60 p-4 rounded-lg mb-3"
              >
                <div>
                  <div className="font-medium">
                    {new Date(item.date).toLocaleDateString()}
                  </div>
                  <div className="text-sm text-gray-400">
                    {new Date(item.date).toLocaleTimeString()}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className={riskColor}>
                    {item.riskScore}%
                  </span>
                  <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-sm capitalize">
                    {item.riskLevel}
                  </span>
                </div>
              </div>
            ))}
        </div>

      </div>
    </motion.div>
  );
}
