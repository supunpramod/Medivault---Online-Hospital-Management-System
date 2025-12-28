
import React, { useState } from 'react';
import { MOCK_REPORTS } from '../constants';
import { MedicalReport } from '../types';
import { geminiService } from '../services/geminiService';

const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState<MedicalReport | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

  const handleSummarize = async (report: MedicalReport) => {
    setIsLoadingSummary(true);
    setAiSummary(null);
    const summary = await geminiService.summarizeReport(
      `Test: ${report.testType}, Date: ${report.date}, Status: ${report.status}, Patient: ${report.patientName}, Doctor: ${report.doctorName}`
    );
    setAiSummary(summary);
    setIsLoadingSummary(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Medical Reports</h2>
          <p className="text-slate-500">View and manage your health records securely.</p>
        </div>
        <div className="flex space-x-2">
           <button className="bg-white text-slate-700 border border-slate-200 px-4 py-2 rounded-xl font-medium hover:bg-slate-50 transition-all">
             Filter
           </button>
           <button className="bg-blue-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-700 shadow-md shadow-blue-100 transition-all">
             Download All
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {MOCK_REPORTS.map((report) => (
            <div 
              key={report.id} 
              className={`p-6 rounded-3xl border transition-all cursor-pointer ${
                selectedReport?.id === report.id 
                ? 'bg-blue-50 border-blue-200 shadow-lg shadow-blue-100/50' 
                : 'bg-white border-slate-100 hover:border-blue-100 hover:shadow-md shadow-sm'
              }`}
              onClick={() => {
                setSelectedReport(report);
                setAiSummary(null);
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-slate-50">
                    {report.testType.includes('X-Ray') ? '🩻' : '🩸'}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{report.testType}</h3>
                    <p className="text-sm text-slate-500">Ordered by {report.doctorName} • {report.date}</p>
                  </div>
                </div>
                <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  report.status === 'Ready' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {report.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          {selectedReport ? (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sticky top-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Report Details</h3>
              
              <div className="space-y-4 mb-8">
                <div className="bg-slate-50 p-4 rounded-2xl">
                   <p className="text-xs font-bold text-slate-400 uppercase mb-1">Observation</p>
                   <p className="text-slate-700">All parameters appear to be within normal clinical range. Patient is advised to continue current medication.</p>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">📄</span>
                    <span className="text-sm font-semibold text-slate-900">Full_Report.pdf</span>
                  </div>
                  <a href={selectedReport.fileUrl} target="_blank" rel="noreferrer" className="text-blue-600 font-bold hover:underline">Download</a>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-2xl">🤖</span>
                  <h4 className="text-lg font-bold text-slate-900">AI Medical Insights</h4>
                </div>
                
                {aiSummary ? (
                  <div className="bg-blue-50/50 p-4 rounded-2xl text-slate-700 text-sm leading-relaxed border border-blue-100">
                    {aiSummary}
                  </div>
                ) : (
                  <button 
                    onClick={() => handleSummarize(selectedReport)}
                    disabled={isLoadingSummary}
                    className="w-full bg-blue-50 text-blue-600 font-bold py-3 rounded-2xl hover:bg-blue-100 transition-all flex items-center justify-center space-x-2"
                  >
                    {isLoadingSummary ? (
                       <span className="animate-pulse">Analyzing...</span>
                    ) : (
                      <>
                        <span>✨</span>
                        <span>Generate Smart Summary</span>
                      </>
                    )}
                  </button>
                )}
                <p className="text-[10px] text-slate-400 mt-4 italic text-center">Powered by Gemini AI. Not a clinical diagnosis.</p>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 rounded-3xl border border-dashed border-slate-200 p-12 text-center text-slate-400">
              <span className="text-4xl block mb-4">👈</span>
              <p>Select a report from the list to view details and AI summary.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
