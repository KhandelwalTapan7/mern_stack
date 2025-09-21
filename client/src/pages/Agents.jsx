import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Agents(){
  const [agents, setAgents] = useState([]);
  const [form, setForm] = useState({ name:'', email:'', phone:'', password:'' });
  const [err, setErr] = useState('');

  const load = async () => {
    const { data } = await api.get('/agents');
    setAgents(data);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/agents', form);
      setForm({ name:'', email:'', phone:'', password:'' });
      setErr('');
      load();
    } catch (e) {
      setErr(e?.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold">Agents</h2>

      <div className="card">
        <div className="card-body">
          <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="label">Name</label>
              <input className="input" placeholder="Agent name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" placeholder="agent@company.com" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
            </div>
            <div>
              <label className="label">Mobile (+cc-number)</label>
              <input className="input" placeholder="+91 98xxxxxxx" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
            </div>
            {err && <p className="text-sm text-red-600 md:col-span-2">{err}</p>}
            <div className="md:col-span-2">
              <button type="submit" className="btn btn-primary">Add Agent</button>
            </div>
          </form>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="card-body p-0">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-900/40">
              <tr>
                <Th>Name</Th><Th>Email</Th><Th>Phone</Th><Th className="text-right pr-6">Action</Th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
              {agents.map(a => (
                <tr key={a._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <Td>{a.name}</Td>
                  <Td>{a.email}</Td>
                  <Td>{a.phone}</Td>
                  <Td className="text-right pr-6">
                    <button
                      onClick={async()=>{await api.delete(`/agents/${a._id}`); load();}}
                      className="btn btn-outline">
                      Delete
                    </button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
          {agents.length === 0 && (
            <div className="p-6 text-sm text-slate-500">No agents yet. Add some above.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function Th({children, className=''}) {
  return <th className={`px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide ${className}`}>{children}</th>
}
function Td({children, className=''}) {
  return <td className={`px-6 py-3 text-sm text-slate-700 dark:text-slate-100 ${className}`}>{children}</td>
}
