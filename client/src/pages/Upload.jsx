import { useState } from 'react';
import api from '../api/axios';

export default function Upload(){
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if(!file) return setErr('Choose a file');
    const fd = new FormData();
    fd.append('file', file);
    try {
      const { data } = await api.post('/upload', fd, { headers:{ 'Content-Type':'multipart/form-data' }});
      setResult(data);
      setErr('');
    } catch (e) {
      setErr(e?.response?.data?.message || 'Upload error');
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold">Upload & Distribute</h2>

      <div className="card">
        <div className="card-body">
          <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 items-start">
            <div className="flex items-center gap-3">
              <input type="file" accept=".csv,.xls,.xlsx" onChange={e=>setFile(e.target.files[0])} className="text-sm" />
              <span className="text-xs text-slate-500">Accepts .csv/.xls/.xlsx (≤ 5MB)</span>
            </div>
            <button type="submit" className="btn btn-primary">Upload</button>
          </form>
          {err && <p className="text-sm text-red-600 mt-3">{err}</p>}
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="text-sm text-slate-600 dark:text-slate-300">Batch: <span className="font-medium">{result.batchId}</span></div>
          <div className="grid md:grid-cols-2 gap-6">
            {result.perAgent.map(pa => (
              <div key={pa.agent._id} className="card">
                <div className="card-body">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{pa.agent.name}</h4>
                    <span className="rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 text-xs px-2 py-1">{pa.leads.length} leads</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{pa.agent.email}</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {pa.leads.map(l => (
                      <li key={l._id}><span className="font-medium">{l.firstName}</span> — {l.phone} {l.notes ? `— ${l.notes}` : ''}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
