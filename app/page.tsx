'use client';
import { useState } from 'react';

export default function Home() {
  const [wardSituation, setWardSituation] = useState('');
  const [jurisdiction, setJurisdiction] = useState('');
  const [familyComposition, setFamilyComposition] = useState('');
  const [financialSituation, setFinancialSituation] = useState('');
  const [careNeeds, setCareNeeds] = useState('');
  const [urgency, setUrgency] = useState('standard');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wardSituation, jurisdiction, familyComposition, financialSituation, careNeeds, urgency }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-amber-400">👨‍👩‍👧</span> AI Guardianship & Elder Law Planning
          </h1>
          <p className="text-gray-400">Generate guardianship petitions, care plans, and state-specific elder law documents</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Ward Situation</label>
            <textarea value={wardSituation} onChange={(e) => setWardSituation(e.target.value)}
              placeholder="Describe the individual needing guardianship: name, age, cognitive condition, medical diagnoses, current decision-making capacity..."
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">State Jurisdiction</label>
              <input type="text" value={jurisdiction} onChange={(e) => setJurisdiction(e.target.value)}
                placeholder="e.g., California, New York"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Urgency Level</label>
              <select value={urgency} onChange={(e) => setUrgency(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option value="standard">Standard (30-60 days)</option>
                <option value="expedited">Expedited (Emergency)</option>
                <option value="emergency">Emergency (Immediate Safety)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Family Composition</label>
            <textarea value={familyComposition} onChange={(e) => setFamilyComposition(e.target.value)}
              placeholder="List family members: spouse, children, siblings, their locations, relationships, any conflicts, nominated guardian..."
              rows={2}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Financial Situation</label>
            <textarea value={financialSituation} onChange={(e) => setFinancialSituation(e.target.value)}
              placeholder="Describe ward's assets and finances: real estate, bank accounts, investments, income sources, debts, any existing powers of attorney..."
              rows={2}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Care Needs</label>
            <textarea value={careNeeds} onChange={(e) => setCareNeeds(e.target.value)}
              placeholder="Describe daily care needs: medication management, mobility assistance, meal preparation, supervision, medical appointments, therapy..."
              rows={2}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-amber-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            {loading ? 'Generating Guardianship Documents...' : 'Generate Guardianship & Elder Law Documents'}
          </button>
        </form>

        {error && <div className="mt-6 bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300">{error}</div>}

        {output && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-amber-400">Guardianship & Elder Law Documents</h2>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-sm text-gray-400 hover:text-white bg-gray-800 px-3 py-1 rounded">Copy</button>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 overflow-x-auto">
              <pre className="whitespace-pre-wrap text-sm font-mono text-gray-200">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
