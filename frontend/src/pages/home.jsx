import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Brain, ClipboardList, Cpu, Heart } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden bg-black text-white">

      <div className="max-w-6xl mx-auto text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/60 border border-slate-800 text-sm text-gray-400 mb-8"
        >
          <Brain className="w-4 h-4 text-cyan-400" />
          Powered by Gradient Boosting AI
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-6"
        >
          MindGuard AI
        </motion.h1>

        <p className="text-cyan-400 text-lg mb-3">
          AI-Powered Burnout Detection for Student Wellness
        </p>

        <p className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Academic burnout affects millions of students worldwide.
          Our machine learning system identifies burnout risk early
          and provides personalized recommendations to protect
          student mental well-being.
        </p>

        <div className="flex justify-center gap-4 mb-16">
          <Link to="/assessment">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition">
              Start Assessment →
            </button>
          </Link>

          <Link to="/about">
            <button className="border border-slate-700 px-6 py-3 rounded-lg hover:bg-slate-800 transition">
              Learn More
            </button>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {[
            { value: "85%", label: "Model Accuracy" },
            { value: "10", label: "Risk Factors" },
            { value: "3", label: "Risk Levels" },
            { value: "ML", label: "AI Powered" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-xl p-6"
            >
              <div className="text-cyan-400 text-xl font-bold">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-4">
            How It <span className="text-purple-400">Works</span>
          </h2>
          <p className="text-gray-400 mb-10">
            Three simple steps to understand your burnout risk and receive AI-driven guidance.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ClipboardList,
                title: "Input Data",
                desc: "Provide responses to 10 psychological and academic indicators.",
              },
              {
                icon: Cpu,
                title: "AI Prediction",
                desc: "Our Gradient Boosting model analyzes your inputs with ~85% accuracy.",
              },
              {
                icon: Heart,
                title: "Get Recommendations",
                desc: "Receive personalized wellness recommendations instantly.",
              },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-xl p-8 shadow-lg hover:border-cyan-500/40 transition"
                >
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mx-auto mb-6 border border-cyan-500/30">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>

                  <div className="text-xs text-cyan-400 mb-2 font-semibold">
                    STEP {i + 1}
                  </div>

                  <h3 className="text-lg font-semibold mb-3">
                    {step.title}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-xl p-12 max-w-3xl mx-auto shadow-xl"
        >
          <h3 className="text-2xl font-bold mb-4">
            Why Burnout Matters
          </h3>

          <p className="text-gray-400 mb-8 leading-relaxed">
            Studies indicate that a majority of students experience academic burnout.
            Without early intervention, it can lead to anxiety, depression,
            poor academic performance, and reduced overall well-being.
            AI-driven early detection helps prevent long-term impact.
          </p>

          <Link to="/assessment">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-lg hover:scale-105 transition">
              Take the Assessment Now
            </button>
          </Link>
        </motion.div>

        <div className="mt-20 text-gray-500 text-sm border-t border-slate-800 pt-6">
          © 2026 MindGuard AI. Built using Machine Learning.
        </div>

      </div>
    </div>
  );
}