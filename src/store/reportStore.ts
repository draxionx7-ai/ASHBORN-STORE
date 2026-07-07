import { create } from 'zustand';

export interface Report {
  id: string;
  reporterId: string;
  targetId: string;
  category: string;
  reason: string;
  veracity: string;
  suggestion: string;
  timestamp: number;
}

interface ReportStore {
  reports: Report[];
  addReport: (report: Omit<Report, 'id' | 'timestamp'>) => void;
  removeReport: (id: string) => void;
}

export const useReportStore = create<ReportStore>((set) => ({
  reports: JSON.parse(localStorage.getItem('ashborn_reports') || '[]'),
  addReport: (reportData) => set((state) => {
    const newReport = {
      ...reportData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };
    const newReports = [...state.reports, newReport];
    localStorage.setItem('ashborn_reports', JSON.stringify(newReports));
    return { reports: newReports };
  }),
  removeReport: (id) => set((state) => {
    const newReports = state.reports.filter(r => r.id !== id);
    localStorage.setItem('ashborn_reports', JSON.stringify(newReports));
    return { reports: newReports };
  })
}));
