import { experiencedCandidates, fresherCandidates } from '../data/mockData';
import type { RoleType } from '../App';

interface ReportsProps {
  roleType: RoleType;
}

export default function Reports({ roleType }: ReportsProps) {
  const candidates = roleType === 'experienced' ? experiencedCandidates : fresherCandidates;

  const total = candidates.length;
  const shortlisted = candidates.filter(c => c.recommendation === 'Shortlist').length;
  const hold = candidates.filter(c => c.recommendation === 'Hold').length;
  const rejected = candidates.filter(c => c.recommendation === 'Reject').length;
  const avgScore = total > 0 ? Math.round(candidates.reduce((sum, c) => sum + c.score, 0) / total) : 0;

  const exportCSV = () => {
    const headers = roleType === 'experienced'
      ? ['Rank', 'Name', 'Email', 'Score', 'Skills Match', 'Experience', 'Recommendation']
      : ['Rank', 'Name', 'Email', 'Score', 'Skills Match', 'Recommendation'];

    const rows = candidates.map(c =>
      roleType === 'experienced'
        ? [c.rank, c.name, c.email, c.score, c.skillsMatch + '%', (c.experience || 0) + ' yrs', c.recommendation]
        : [c.rank, c.name, c.email, c.score, c.skillsMatch + '%', c.recommendation]
    );

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `candidates_${roleType}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const json = JSON.stringify(candidates, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `candidates_${roleType}_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Export Buttons */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="text-sm font-medium text-slate-700 mb-4">Export Data</h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-slate-800 text-white text-sm font-medium hover:bg-slate-700 transition-colors"
          >
            Export CSV
          </button>
          <button
            onClick={exportJSON}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            Export JSON
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Total</p>
          <p className="text-2xl font-semibold text-slate-800">{total}</p>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Shortlisted</p>
          <p className="text-2xl font-semibold text-emerald-700">{shortlisted}</p>
          <p className="text-xs text-slate-400 mt-1">{total > 0 ? Math.round((shortlisted / total) * 100) : 0}%</p>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">On Hold</p>
          <p className="text-2xl font-semibold text-amber-700">{hold}</p>
          <p className="text-xs text-slate-400 mt-1">{total > 0 ? Math.round((hold / total) * 100) : 0}%</p>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Rejected</p>
          <p className="text-2xl font-semibold text-red-700">{rejected}</p>
          <p className="text-xs text-slate-400 mt-1">{total > 0 ? Math.round((rejected / total) * 100) : 0}%</p>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Avg Score</p>
          <p className="text-2xl font-semibold text-slate-800">{avgScore}</p>
          <p className="text-xs text-slate-400 mt-1">Out of 100</p>
        </div>
      </div>

      {/* Distribution Chart */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="text-sm font-medium text-slate-700 mb-5">Score Distribution</h3>
        <div className="space-y-3">
          {[
            { label: '90-100', count: candidates.filter(c => c.score >= 90).length },
            { label: '80-89', count: candidates.filter(c => c.score >= 80 && c.score < 90).length },
            { label: '70-79', count: candidates.filter(c => c.score >= 70 && c.score < 80).length },
            { label: 'Below 70', count: candidates.filter(c => c.score < 70).length },
          ].map((bucket) => (
            <div key={bucket.label}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-slate-600">{bucket.label}</span>
                <span className="text-sm font-medium text-slate-700">{bucket.count}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-slate-400 h-2 rounded-full transition-all"
                  style={{ width: `${total > 0 ? (bucket.count / total) * 100 : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

