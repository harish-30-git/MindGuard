import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { predictBurnout } from "../api/api";
import RiskGauge from "../components/RiskGauge";
import ParticlesBg from "../components/particlesBg";
import Confetti from "react-confetti";

const factors = [
  { key: "anxiety_level", label: "Anxiety Level", desc: "How anxious do you feel on a daily basis?" },
  { key: "self_esteem", label: "Self Esteem", desc: "How would you rate your overall self-esteem?" },
  { key: "mental_health_history", label: "Mental Health History", desc: "Any history of mental health conditions? (0=None, 10=Significant)" },
  { key: "depression", label: "Depression", desc: "How often do you experience feelings of depression?" },
  { key: "sleep_quality", label: "Sleep Quality", desc: "How would you rate your sleep quality?" },
  { key: "study_load", label: "Study Load", desc: "How heavy is your current study workload?" },
  { key: "academic_performance", label: "Academic Performance", desc: "How well are you performing academically?" },
  { key: "social_support", label: "Social Support", desc: "How strong is your social support network?" },
  { key: "peer_pressure", label: "Peer Pressure", desc: "How much peer pressure do you experience?" },
  { key: "bullying", label: "Bullying", desc: "Have you experienced bullying? (0=Never, 10=Severe)" },
];

export default function Assessment() {

  const [form, setForm] = useState(
    Object.fromEntries(factors.map(f => [f.key, 5]))
  );

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setResult(null);

    try {
      const data = await predictBurnout(form); 

      setResult(data);
      setLoading(false);

     
      if (data.risk_level === "low") {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }

      const previous = JSON.parse(localStorage.getItem("burnoutHistory")) || [];

      localStorage.setItem(
        "burnoutHistory",
        JSON.stringify([
          {
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            inputs: form,
            riskScore: data.risk_score,
            riskLevel: data.risk_level,
          },
          ...previous,
        ])
      );

    } catch (err) {
      console.error("Backend error:", err);
      setLoading(false);
    }
  };

  const getRecommendations = (data) => {
    const recs = [];

    if (data.sleep_quality < 4)
      recs.push("🛌 Improve sleep schedule to reduce burnout risk.");

    if (data.study_load > 7)
      recs.push("📚 Consider managing study workload more efficiently.");

    if (data.social_support < 4)
      recs.push("🤝 Increase social interactions for better emotional balance.");

    if (data.anxiety_level > 7)
      recs.push("🧘 Practice relaxation and breathing exercises.");

    if (data.depression > 7)
      recs.push("💙 Consider speaking to a counselor or mental health professional.");

    if (recs.length === 0)
      recs.push("✅ Your indicators look balanced. Keep maintaining healthy habits!");

    return recs;
  };

  return (
    <div className="relative min-h-screen pt-28 px-6 pb-16 flex justify-center overflow-hidden bg-black text-white">

      <ParticlesBg />

      {showConfetti && <Confetti recycle={false} numberOfPieces={300} />}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl"
      >

        <h1 className="text-4xl font-bold text-center mb-3 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Burnout Assessment
        </h1>

        <p className="text-center text-gray-400 mb-10">
          Rate each factor on a scale of 0–10 based on your current experience.
        </p>

        
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-xl space-y-8">

          {factors.map((factor) => (
            <div key={factor.key}>
              <div className="flex justify-between items-center mb-2">
                <div>
                  <h3 className="font-semibold">{factor.label}</h3>
                  <p className="text-xs text-gray-400">{factor.desc}</p>
                </div>
                <span className="text-cyan-400 font-semibold">
                  {form[factor.key]}
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="10"
                value={form[factor.key]}
                onChange={(e) => handleChange(factor.key, Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none bg-gradient-to-r from-cyan-500 to-purple-600"
              />
            </div>
          ))}

        
          <div className="text-center pt-4">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-gradient-to-r from-cyan-500 to-purple-600 px-10 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition disabled:opacity-50"
            >
              {loading ? "Analyzing..." : "Predict Burnout"}
            </button>
          </div>
        </div>

        
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-16 bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl p-10 shadow-xl text-center"
            >
              <h3 className="text-3xl font-bold mb-6">
                Risk Level:{" "}
                <span className={`capitalize ${
                  result.risk_level === "low"
                    ? "text-green-400"
                    : result.risk_level === "medium"
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}>
                  {result.risk_level}
                </span>
              </h3>

              <RiskGauge score={result.risk_score} />

              
              <div className="mt-10 text-left">
                <h3 className="text-xl text-cyan-400 mb-4">
                  🤖 AI Recommendations
                </h3>

                {getRecommendations(form).map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-slate-800/70 p-4 rounded-lg mb-3 border border-slate-700"
                  >
                    {r}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
