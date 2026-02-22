import { motion } from "framer-motion";

export default function RiskGauge({ score }) {
  const radius = 100;
  const stroke = 16;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * Math.PI; 

  
  const progress = (score / 100) * circumference;

  const getColor = () => {
    if (score < 40) return "#22c55e"; 
    if (score < 70) return "#facc15"; 
    return "#ef4444"; 
  };

  return (
    <div className="flex flex-col items-center justify-center mt-10">

      <svg
        width={radius * 2}
        height={radius}
        viewBox={`0 0 ${radius * 2} ${radius}`}
      >
     
        <path
          d={`
            M ${stroke} ${radius}
            A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${radius * 2 - stroke} ${radius}
          `}
          fill="transparent"
          stroke="#1e293b"
          strokeWidth={stroke}
          strokeLinecap="round"
        />

      
        <motion.path
          d={`
            M ${stroke} ${radius}
            A ${normalizedRadius} ${normalizedRadius} 0 0 1 ${radius * 2 - stroke} ${radius}
          `}
          fill="transparent"
          stroke={getColor()}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </svg>

   
      <div className="absolute mt-6 text-4xl font-bold text-white">
        {score}%
      </div>

      <div className="mt-2 text-gray-400 text-sm">
        Burnout Severity Index
      </div>
    </div>
  );
}