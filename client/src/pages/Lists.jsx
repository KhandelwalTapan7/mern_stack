import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Lists(){
  const [batches, setBatches] = useState([]);

  useEffect(()=>{
    api.get('/leads/batches').then(({data})=>setBatches(data));
  },[]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Uploaded Batches</h2>
      <div className="card">
        <div className="card-body">
          {batches.length === 0 ? (
            <p className="text-slate-600 dark:text-slate-300">No batches yet. Upload a CSV/XLSX in the <b>Upload</b> tab.</p>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {batches.map(b => (
                <li key={b._id} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="font-medium">{b._id}</div>
                    <div className="text-slate-500 dark:text-slate-400 text-xs">Stored in MongoDB</div>
                  </div>
                  <span className="rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 text-xs px-3 py-1">{b.count} items</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
