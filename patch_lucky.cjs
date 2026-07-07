const fs = require('fs');
let code = fs.readFileSync('src/components/LuckyDrawModal.tsx', 'utf-8');

code = code.replace(
  "import { X, Sparkles, Loader2 } from 'lucide-react';",
  "import { X, Sparkles, Loader2, Gift } from 'lucide-react';"
);

const oldSparkles = `<Sparkles size={48} className="text-purple-500 mb-4 animate-pulse" />`;
const newWheel = `
        {/* Wheel Container */}
        <div className="relative mb-6 flex items-center justify-center w-32 h-32">
          {/* Inner static icon */}
          <div className="absolute z-10 flex items-center justify-center">
            {result ? <Gift size={40} className="text-purple-400" /> : <Sparkles size={40} className="text-purple-500" />}
          </div>
          
          {/* Spinning wheel rim */}
          <div 
            className={\`w-full h-full rounded-full border-4 border-dashed border-purple-500/50 transition-all \${
              spinning ? 'animate-[spin_0.5s_linear_infinite]' : ''
            }\`}
            style={{
              boxShadow: spinning ? '0 0 30px rgba(168,85,247,0.5)' : '0 0 15px rgba(168,85,247,0.2)'
            }}
          ></div>
        </div>`;

code = code.replace(oldSparkles, newWheel);

fs.writeFileSync('src/components/LuckyDrawModal.tsx', code);
