import { useReportStore } from '../store/reportStore';

// 1. WHATSAPP ALERT FUNCTION
export async function sendWhatsAppAlert(username: string, reason: string, action: string) {
  const phone = "358500757546";
  const apikey = "9837394";
  const message = `🚨 ASHBORN ALERT 🚨 Target: ${username} | Reason: ${reason} | Action: ${action}`;
  const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encodeURIComponent(message)}&apikey=${apikey}`;
  
  try {
    await fetch(url);
    console.log("Alert Sent to +358");
  } catch (err) {
    console.error("WhatsApp Alert Failed", err);
  }
}

// AI Engine Simulation
export function analyzeReport(reason: string) {
  const lowerReason = reason.toLowerCase();
  
  let suggestion = 'SUSPEND';
  let veracity = 'TRUE';
  
  if (lowerReason.includes('scam') || lowerReason.includes('fraud') || lowerReason.includes('steal')) {
    suggestion = 'BAN';
  } else if (lowerReason.includes('spam') || lowerReason.includes('annoying')) {
    suggestion = 'DEDUCT POINTS';
  } else if (lowerReason.length < 5) {
    veracity = 'FALSE';
    suggestion = 'IGNORE';
  }
  
  return { veracity, suggestion };
}

// 2. ENFORCEMENT & REPORT LOGIC
export function handleReportSubmit(reporterId: string, targetUser: string, category: string, reason: string) {
  // AI Logic: Analyze reason
  const AI_Analysis = analyzeReport(reason); 
  
  // Always log report
  useReportStore.getState().addReport({
    reporterId,
    targetId: targetUser,
    category,
    reason,
    veracity: AI_Analysis.veracity,
    suggestion: AI_Analysis.suggestion
  });

  if (AI_Analysis.veracity === 'TRUE') {
    // Send Alert
    sendWhatsAppAlert(targetUser, reason, AI_Analysis.suggestion);
  }
}
