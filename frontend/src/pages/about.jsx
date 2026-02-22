import { motion } from "framer-motion";
import {
  Target,
  Lightbulb,
  Database,
  Cpu,
  TrendingUp,
  Brain
} from "lucide-react";

const sections = [
  {
    icon: Target,
    title: "Problem Statement",
    content:
      "Student burnout has become a silent epidemic in educational institutions worldwide. Academic pressure, anxiety, sleep issues, and social factors contribute to declining performance and mental health. Early detection is critical for timely intervention.",
  },
  {
    icon: Lightbulb,
    title: "Proposed Solution",
    content:
      "MindGuard AI uses a trained Gradient Boosting Classifier to proactively predict student burnout risk based on 10 psychological, academic, and social indicators. The system provides early warnings and personalized AI-driven recommendations.",
  },
  {
    icon: Database,
    title: "Dataset Overview",
    content:
      "The model was trained on a structured student wellness dataset containing factors such as anxiety level, depression, sleep quality, study load, academic performance, social support, peer pressure, bullying, and mental health history.",
  },
  {
    icon: Cpu,
    title: "Machine Learning Model",
    content:
      "We employ a Gradient Boosting Classifier combined with probability calibration (CalibratedClassifierCV) for accurate multi-class prediction (Low, Medium, High). The model achieves approximately 85% accuracy with balanced precision and recall.",
  },
  {
    icon: TrendingUp,
    title: "Innovation & Future Scope",
    content:
      "Future enhancements include real-time monitoring, larger datasets, deep learning integration, institutional dashboards, and adaptive AI models for continuous performance improvement.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen pt-28 pb-20 px-6 relative overflow-hidden flex justify-center bg-black text-white">

      <div className="w-full max-w-4xl">

     
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            About MindGuard AI
          </h1>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Understanding the science and technology behind our burnout prediction system.
          </p>
        </motion.div>

       
        <div className="space-y-6">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-xl p-6 shadow-lg hover:border-cyan-500/30 transition"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold mb-2">
                      {section.title}
                    </h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

       
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-slate-900/70 backdrop-blur-xl border border-cyan-500/40 rounded-2xl p-10 text-center shadow-2xl"
        >
          <Brain className="w-10 h-10 text-cyan-400 mx-auto mb-4" />

          <div className="text-5xl font-bold text-cyan-400 mb-2">
            85%
          </div>

          <p className="text-lg font-medium mb-1">
            Model Accuracy
          </p>

          <p className="text-sm text-gray-400">
            Gradient Boosting Classifier with Probability Calibration
          </p>
        </motion.div>

      </div>
    </div>
  );
}