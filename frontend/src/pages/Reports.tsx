import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function Reports() {
  const chartData = [
    { month: 'JAN', corporate: 40, litigation: 70 },
    { month: 'FEB', corporate: 55, litigation: 45 },
    { month: 'MAR', corporate: 80, litigation: 30 },
    { month: 'APR', corporate: 65, litigation: 85 },
    { month: 'MAY', corporate: 40, litigation: 60 },
    { month: 'JUN', corporate: 90, litigation: 20 },
  ];

  const handleDownloadPdf = () => {
    const rawData = "DUMMY_PDF_BINARY_PAYLOAD_GENERATED";
    const blob = new Blob([rawData], { type: "application/pdf" });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = `CCMS_Quarterly_Report_Q3.pdf`;
    link.click();
  };

  const handleExportCsv = () => {
    const headers = "Month,Corporate Analytics,Litigation Analytics\n";
    const rows = chartData.map(r => `${r.month},${r.corporate},${r.litigation}`).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `CCMS_Metrics_Export.csv`;
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-primary-container font-headline tracking-tight">Reports &amp; Analytics</h2>
          <p className="text-on-surface-variant font-body mt-1">Comprehensive overview of firm performance and case metrics for Q3 2023.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleDownloadPdf} className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-lowest text-primary-container font-semibold rounded-xl shadow-sm hover:shadow-md transition-all text-sm border border-outline-variant/20 cursor-pointer">
            <span className="material-symbols-outlined text-sm" data-icon="description">description</span>
            Download PDF
          </button>
          <button onClick={handleExportCsv} className="flex items-center gap-2 px-5 py-2.5 bg-tertiary text-white font-semibold rounded-xl shadow-sm hover:opacity-90 transition-all text-sm cursor-pointer">
            <span className="material-symbols-outlined text-sm" data-icon="csv">csv</span>
            Export CSV
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-blue-900/5">
          <p className="text-xs font-bold text-outline uppercase tracking-widest font-headline mb-2">Total Cases</p>
          <h3 className="text-3xl font-black text-primary-container font-headline">1,284</h3>
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-600">
            <span className="material-symbols-outlined text-sm" data-icon="trending_up">trending_up</span>
            <span>+12.4% from last month</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-blue-900/5">
          <p className="text-xs font-bold text-outline uppercase tracking-widest font-headline mb-2">Active Ratio</p>
          <h3 className="text-3xl font-black text-primary-container font-headline">64.2%</h3>
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-amber-600">
            <span className="material-symbols-outlined text-sm" data-icon="horizontal_rule">horizontal_rule</span>
            <span>Stable vs previous quarter</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-blue-900/5">
          <p className="text-xs font-bold text-outline uppercase tracking-widest font-headline mb-2">Avg. Resolution</p>
          <h3 className="text-3xl font-black text-primary-container font-headline">142 Days</h3>
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-600">
            <span className="material-symbols-outlined text-sm" data-icon="trending_down">trending_down</span>
            <span>-8 days improvement</span>
          </div>
        </div>

        <div className="bg-primary-container p-6 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-xs font-bold text-on-primary-container uppercase tracking-widest font-headline mb-2">Firm Revenue</p>
            <h3 className="text-3xl font-black text-white font-headline">₹2.4M</h3>
            <p className="text-blue-300 text-[10px] mt-4 font-semibold w-max bg-blue-900/50 px-2 py-0.5 rounded">PROJECTED Q4 GROWTH: +18%</p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <span className="material-symbols-outlined text-8xl text-white" data-icon="payments">payments</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-blue-900/5 flex flex-col">
          <div className="mb-4">
            <h4 className="text-lg font-bold text-primary-container font-headline">Monthly Case Intake</h4>
          </div>
          <div className="flex-1 w-full relative min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#718096', fontWeight: 'bold' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#718096' }} />
                <Tooltip cursor={{ fill: 'rgba(0, 33, 71, 0.05)' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 'bold', paddingTop: '10px' }} />
                <Bar dataKey="corporate" name="Corporate" fill="#002147" radius={[4, 4, 0, 0]} />
                <Bar dataKey="litigation" name="Litigation" fill="#735c00" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-blue-900/5">
          <h4 className="text-lg font-bold text-primary-container font-headline mb-8">Case Ratio</h4>
          <div className="flex justify-center items-center py-6">
            <div className="relative w-48 h-48 rounded-full border-[16px] border-surface-container flex items-center justify-center shadow-inner">
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                <circle cx="50%" cy="50%" fill="none" r="42%" stroke="#002147" strokeDasharray="264" strokeDashoffset="66" strokeWidth="16"></circle>
                <circle cx="50%" cy="50%" fill="none" r="42%" stroke="#735c00" strokeDasharray="264" strokeDashoffset="198" strokeWidth="16"></circle>
              </svg>
              <div className="text-center z-10">
                <p className="text-3xl font-black text-primary-container leading-none">842</p>
                <p className="text-[10px] font-bold text-outline uppercase tracking-wider mt-1">Total Active</p>
              </div>
            </div>
          </div>
          <div className="mt-10 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary-container"></span>
                <span className="text-sm font-medium text-slate-700">Closed Cases</span>
              </div>
              <span className="text-sm font-bold text-primary-container">75%</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-tertiary"></span>
                <span className="text-sm font-medium text-slate-700">Active Cases</span>
              </div>
              <span className="text-sm font-bold text-primary-container">25%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Insights & Reports Row */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-surface-container-low p-8 rounded-3xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-primary-container rounded-2xl flex items-center justify-center text-white">
              <span className="material-symbols-outlined" data-icon="auto_awesome">auto_awesome</span>
            </div>
            <div>
              <h4 className="font-bold text-primary-container font-headline">Intelligence Insight</h4>
              <p className="text-xs text-on-primary-container font-medium">AI-driven projection based on historical data</p>
            </div>
          </div>
          <p className="text-primary-container/80 text-sm leading-relaxed mb-6 font-body">
            Based on current intake trends in <strong>Employment Law</strong> and <strong>Intellectual Property</strong>, the firm is projected to exceed Q4 revenue targets by 14%. We recommend increasing resource allocation to the litigation department to handle the 12% rise in active pre-trial motions.
          </p>
          <button className="text-tertiary font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all cursor-pointer">
            Full Projection Report
            <span className="material-symbols-outlined text-sm" data-icon="arrow_forward">arrow_forward</span>
          </button>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-blue-900/5">
          <h4 className="text-lg font-bold text-primary-container font-headline mb-6">Recent Reports</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-surface rounded-2xl hover:bg-surface-container transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-900 group-hover:bg-blue-900 group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-xl" data-icon="history_edu">history_edu</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-primary-container">Q3 Client Retention Analysis</p>
                  <p className="text-[10px] text-outline font-semibold mt-0.5">Generated 2 hours ago &bull; 4.2 MB</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:text-primary-container" data-icon="download">download</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-surface rounded-2xl hover:bg-surface-container transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-900 group-hover:bg-blue-900 group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-xl" data-icon="balance">balance</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-primary-container">Case Success Probability Index</p>
                  <p className="text-[10px] text-outline font-semibold mt-0.5">Generated Yesterday &bull; 1.8 MB</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:text-primary-container" data-icon="download">download</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-surface rounded-2xl hover:bg-surface-container transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-900 group-hover:bg-blue-900 group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-xl" data-icon="receipt_long">receipt_long</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-primary-container">Unbilled Hour Audit Report</p>
                  <p className="text-[10px] text-outline font-semibold mt-0.5">Generated Sep 24 &bull; 3.5 MB</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:text-primary-container" data-icon="download">download</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
