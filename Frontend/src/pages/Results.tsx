import { experiencedCandidates, fresherCandidates } from '../data/mockData';
import type { RoleType } from '../App';

interface ResultsProps {
  roleType: RoleType;
  onCandidateClick: (id: string) => void;
}

const getRecommendationStyle = (rec: string) => {
  switch (rec) {
    case 'Shortlist':
      return 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200';
    case 'Hold':
      return 'bg-amber-50 text-amber-700 ring-1 ring-amber-200';
    case 'Reject':
      return 'bg-red-50 text-red-700 ring-1 ring-red-200';
    default:
      return 'bg-slate-50 text-slate-600 ring-1 ring-slate-200';
  }
};

export default function Results({ roleType, onCandidateClick }: ResultsProps) {
  const candidates = roleType === 'experienced' ? experiencedCandidates : fresherCandidates;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {candidates.length} candidates ranked
        </p>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-medium ring-1 ring-emerald-200">
            {candidates.filter(c => c.recommendation === 'Shortlist').length} Shortlisted
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 text-xs font-medium ring-1 ring-amber-200">
            {candidates.filter(c => c.recommendation === 'Hold').length} Hold
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 text-red-700 text-xs font-medium ring-1 ring-red-200">
            {candidates.filter(c => c.recommendation === 'Reject').length} Rejected
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Rank</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Candidate</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Score</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Match</th>
                {roleType === 'experienced' && (
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Exp</th>
                )}
                <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider w-80">Reason</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {candidates.map((candidate) => (
                <tr
                  key={candidate.id}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-slate-700">{candidate.rank}</span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => onCandidateClick(candidate.id)}
                      className="text-left"
                    >
                      <p className="text-sm font-medium text-slate-800 hover:text-slate-600 hover:underline underline-offset-2 transition-colors">
                        {candidate.name}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{candidate.email}</p>
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-16 bg-slate-200 rounded-full h-1.5">
                        <div
                          className="bg-slate-600 h-1.5 rounded-full"
                          style={{ width: `${candidate.score}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{candidate.score}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm text-slate-600">{candidate.skillsMatch}%</span>
                  </td>
                  {roleType === 'experienced' && (
                    <td className="px-5 py-4">
                      <span className="text-sm text-slate-600">{candidate.experience}y</span>
                    </td>
                  )}
                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed" title={candidate.reason}>
                      {candidate.reason}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-medium ${getRecommendationStyle(candidate.recommendation)}`}>
                      {candidate.recommendation}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty state */}
      {candidates.length === 0 && (
        <div className="text-center py-16">
          <p className="text-slate-400 text-sm">No candidates found. Run AI ranking to see results.</p>
        </div>
      )}
    </div>
  );
}

