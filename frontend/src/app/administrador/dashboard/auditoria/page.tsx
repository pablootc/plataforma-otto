// Professional SVG Icons
const TerminalIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>;
const HistoryIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;

export default function AuditoriaPage() {
  const logs = [
    { id: 1, user: "admin", action: "Generación de Batch RC-1400", date: "2026-03-29 12:45", ip: "192.168.1.45" },
    { id: 2, user: "p1@correo.cl", action: "Inicio de Sesión", date: "2026-03-29 11:30", ip: "200.54.12.3" },
    { id: 3, user: "admin", action: "Modificación de Guía de Armado", date: "2026-03-28 16:20", ip: "192.168.1.45" },
  ];

  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 flex flex-col space-y-10">
      <div className="flex justify-between items-center bg-gray-50/50 p-8 rounded-[2rem] border border-gray-100">
        <div>
          <h1 className="text-3xl font-black font-[var(--font-outfit)] text-utem-dark tracking-tighter uppercase underline decoration-utem-innova underline-offset-8">Auditoría del Sistema</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px] mt-2">Registro de traza institucional y seguridad</p>
        </div>
      </div>

      <div className="bg-utem-dark p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 text-white/5 group-hover:text-white/10 transition-colors"><TerminalIcon /></div>
        <div className="font-mono text-[13px] text-utem-green space-y-2 relative z-10">
          <p className="flex gap-4"><span className="opacity-40">::</span> [AUTH_MODULE] :: Database Connection: STABLE</p>
          <p className="flex gap-4"><span className="opacity-40">::</span> [OTTO_BLOCKLY] :: Syncing with Comuna RENCA...</p>
          <p className="flex gap-4 text-utem-innova"><span className="opacity-40">::</span> [CRITICAL] :: 128 New Hashes Provisioned Successfully.</p>
        </div>
      </div>

      <div className="overflow-x-auto px-2">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-gray-50">
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Sujeto</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Acción Registrada</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Timestamp</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Origen IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50 transition-all font-medium">
                <td className="px-6 py-5">
                   <span className="font-black text-utem-dark text-[14px] uppercase tracking-tighter">@{log.user}</span>
                </td>
                <td className="px-6 py-5">
                   <span className="text-xs text-gray-400 font-bold italic tracking-tight">{log.action}</span>
                </td>
                <td className="px-6 py-5">
                   <div className="flex items-center gap-2 text-[11px] font-black text-utem-innova">
                      <HistoryIcon /> {log.date}
                   </div>
                </td>
                <td className="px-6 py-5 font-mono text-[11px] text-gray-300 tracking-[0.1em]">{log.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
