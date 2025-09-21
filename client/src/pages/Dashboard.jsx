import { useAuth } from '../context/AuthContext';

export default function Dashboard(){
  const { user } = useAuth();
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white p-6">
        <h2 className="text-2xl font-semibold">Welcome, {user?.name} 👋</h2>
        <p className="text-white/80 mt-1">Manage agents, upload lead lists, and view distributions.</p>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Stat title="Agents" value="5" hint="recommended for equal split" />
        <Stat title="Batches" value="check Lists" hint="historical uploads" />
        <Stat title="File Types" value=".csv .xls .xlsx" hint="≤ 5MB" />
        <Stat title="Security" value="JWT" hint="protected routes" />
      </section>

      <div className="card">
        <div className="card-body">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-indigo-100 text-indigo-700 grid place-items-center text-lg">ℹ️</div>
            <div>
              <h3 className="font-semibold">Quick start</h3>
              <ol className="list-decimal pl-5 text-slate-700 dark:text-slate-300 text-sm space-y-1 mt-2">
                <li>Add exactly <b>5 agents</b></li>
                <li>Upload a CSV/XLSX with <b>FirstName, Phone, Notes</b></li>
                <li>See your results on the <b>Lists</b> tab</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ title, value, hint }) {
  return (
    <div className="card">
      <div className="card-body">
        <div className="text-sm text-slate-500 dark:text-slate-400">{title}</div>
        <div className="text-2xl font-semibold mt-1">{value}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">{hint}</div>
      </div>
    </div>
  );
}
