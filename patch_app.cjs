const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  "import { Terms } from './pages/Terms';",
  "import { Terms } from './pages/Terms';\nimport { LuckyDrawModal } from './components/LuckyDrawModal';\nimport { useState } from 'react';"
);

const luckyDrawLogic = `
  const [showLuckyDraw, setShowLuckyDraw] = useState(false);
  
  useEffect(() => {
    if (user) {
      const today = new Date().toISOString().split('T')[0];
      const lastDraw = localStorage.getItem('luckyDrawCompleted');
      
      if (lastDraw !== today) {
        const timer = setTimeout(() => {
          setShowLuckyDraw(true);
        }, 1500);
        return () => clearTimeout(timer);
      }
    }
  }, [user]);

  const handleCloseLuckyDraw = () => {
    setShowLuckyDraw(false);
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem('luckyDrawCompleted', today);
  };
`;

code = code.replace(
  "const { logout, user } = useAuthStore();",
  `const { logout, user } = useAuthStore();\n${luckyDrawLogic}`
);

code = code.replace(
  "<Toaster position=\"top-center\" />",
  `<Toaster position="top-center" />\n      {showLuckyDraw && <LuckyDrawModal onClose={handleCloseLuckyDraw} />}`
);

fs.writeFileSync('src/App.tsx', code);
