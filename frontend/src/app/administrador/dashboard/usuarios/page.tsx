// Professional SVG Icons
const UserPlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/></svg>;
const MailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><rect width="20" height="16" x="2" y="4" rx="2"/></svg>;

export default function UsuariosPage() {
  const users = [
    { id: 1, name: "Juan Pérez", email: "p1@correo.cl", role: "Profesor", school: "Liceo Bicentenario Renca", status: "Activo" },
    { id: 2, name: "Maria Garcia", email: "m.garcia@utem.cl", role: "Admin", school: "UTEM - Innova", status: "Activo" },
    { id: 3, name: "Pedro Soto", email: "psoto@colegio.cl", role: "Profesor", school: "Escuela Capitán Pastene", status: "Pendiente" },
  ];

  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 flex flex-col space-y-10">
      <div className="flex justify-between items-center bg-gray-50/50 p-8 rounded-[2rem] border border-gray-100">
        <div>
          <h1 className="text-3xl font-black font-[var(--font-outfit)] text-utem-dark tracking-tighter uppercase">Gestión de Usuarios</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px] mt-1">Control de acceso institucional Innova UTEM</p>
        </div>
        <button className="bg-utem-dark text-white font-black px-8 py-4 rounded-2xl shadow-xl hover:bg-black hover:scale-105 transition-all text-xs uppercase tracking-widest flex items-center gap-2">
          <UserPlusIcon /> Invitar Usuario
        </button>
      </div>

      <div className="overflow-x-auto px-2">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-gray-50">
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Identidad</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Rol Sistema</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Institución Asignada</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Estado</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-6 py-6">
                   <div className="flex flex-col">
                      <span className="font-black text-utem-dark text-lg">{user.name}</span>
                      <span className="text-gray-400 font-bold text-xs flex items-center gap-1.5"><MailIcon /> {user.email}</span>
                   </div>
                </td>
                <td className="px-6 py-6 font-medium">
                  <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border-2 ${user.role === 'Admin' ? 'bg-purple-100 text-purple-700 border-purple-200 shadow-sm shadow-purple-100' : 'bg-blue-100 text-blue-700 border-blue-200 shadow-sm shadow-blue-100'}`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-6">
                   <div className="flex flex-col">
                      <span className="text-xs font-black text-utem-dark/70 tracking-tight">{user.school}</span>
                      <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Región Metropolitana</span>
                   </div>
                </td>
                <td className="px-6 py-6">
                  <span className={`inline-flex items-center gap-2 text-[10px] font-black px-3 py-1.5 rounded-lg border ${user.status === 'Activo' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Activo' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-6 text-right">
                  <button className="text-utem-innova/40 hover:text-utem-innova font-black text-[11px] uppercase tracking-widest transition-colors">Editar Perfil</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
