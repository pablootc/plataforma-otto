"use client";

import { useEffect, useState } from "react";
import { getApiData } from "@/lib/api-client";
import Modal from "@/components/admin/Modal";

type UserRole = "Profesor" | "Agente Municipal" | "Admin";
type UserStatus = "Activo" | "Pendiente" | "Inactivo";

interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  school: string;
  status: UserStatus;
}

interface Colegio {
  id: number;
  nombre: string;
}

const UserPlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <line x1="19" y1="8" x2="19" y2="14"/>
    <line x1="16" y1="11" x2="22" y2="11"/>
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    <rect width="20" height="16" x="2" y="4" rx="2"/>
  </svg>
);

const roleBadge: Record<UserRole, string> = {
  Profesor: "bg-blue-100 text-blue-700 border-blue-200 shadow-sm shadow-blue-100",
  "Agente Municipal": "bg-green-100 text-green-700 border-green-200 shadow-sm shadow-green-100",
  Admin: "bg-purple-100 text-purple-700 border-purple-200 shadow-sm shadow-purple-100",
};

const statusBadge: Record<UserStatus, string> = {
  Activo: "bg-green-50 text-green-700 border-green-200",
  Pendiente: "bg-orange-50 text-orange-700 border-orange-200",
  Inactivo: "bg-gray-50 text-gray-500 border-gray-200",
};

const statusDot: Record<UserStatus, string> = {
  Activo: "bg-green-500",
  Pendiente: "bg-orange-500",
  Inactivo: "bg-gray-400",
};

const ROLES: UserRole[] = ["Profesor", "Agente Municipal", "Admin"];
const STATUSES: UserStatus[] = ["Activo", "Pendiente", "Inactivo"];
type FilterTab = "Todos" | UserRole;
const TABS: FilterTab[] = ["Todos", "Profesor", "Agente Municipal", "Admin"];

const inputClass =
  "w-full bg-utem-gray border-2 border-transparent focus:border-utem-dark rounded-xl px-4 py-3 text-base font-bold text-utem-dark outline-none transition-all";
const labelClass = "text-sm font-bold text-utem-dark/70 uppercase tracking-wider mb-1 block";
const submitClass =
  "w-full bg-utem-dark hover:bg-black text-white font-bold text-base px-6 py-4 rounded-xl shadow-lg transition-all mt-4";

interface UserFormData {
  name: string;
  email: string;
  role: UserRole;
  school: string;
  status: UserStatus;
}

function UserForm({
  initial,
  colegios,
  onSubmit,
  loading,
  error,
}: {
  initial: UserFormData;
  colegios: Colegio[];
  onSubmit: (data: UserFormData) => void;
  loading: boolean;
  error: string | null;
}) {
  const [form, setForm] = useState<UserFormData>(initial);

  function set(field: keyof UserFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="flex flex-col gap-4"
    >
      <div>
        <label className={labelClass}>Nombre</label>
        <input
          className={inputClass}
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          required
          placeholder="Nombre completo"
        />
      </div>
      <div>
        <label className={labelClass}>Email</label>
        <input
          className={inputClass}
          type="email"
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          required
          placeholder="correo@institución.cl"
        />
      </div>
      <div>
        <label className={labelClass}>Rol</label>
        <select
          className={inputClass}
          value={form.role}
          onChange={(e) => set("role", e.target.value as UserRole)}
          required
        >
          {ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>
      <div>
        <label className={labelClass}>Colegio</label>
        <select
          className={inputClass}
          value={form.school}
          onChange={(e) => set("school", e.target.value)}
          required
        >
          <option value="">Seleccionar colegio…</option>
          {colegios.map((c) => (
            <option key={c.id} value={c.nombre}>{c.nombre}</option>
          ))}
          <option value="UTEM - Innova">UTEM - Innova</option>
          <option value="Red territorial piloto">Red territorial piloto</option>
        </select>
      </div>
      <div>
        <label className={labelClass}>Estado</label>
        <select
          className={inputClass}
          value={form.status}
          onChange={(e) => set("status", e.target.value as UserStatus)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
      <button type="submit" className={submitClass} disabled={loading}>
        {loading ? "Guardando…" : "Guardar"}
      </button>
    </form>
  );
}

const EMPTY_FORM: UserFormData = { name: "", email: "", role: "Profesor", school: "", status: "Pendiente" };

export default function UsuariosPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [colegios, setColegios] = useState<Colegio[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("Todos");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mutError, setMutError] = useState<string | null>(null);

  const [modalCreate, setModalCreate] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [modalDelete, setModalDelete] = useState(false);
  const [editTarget, setEditTarget] = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);

  async function loadUsers(): Promise<void> {
    const response = await getApiData<User[]>("/api/admin/users");
    setUsers(response);
  }

  async function loadColegios(): Promise<void> {
    const response = await getApiData<Colegio[]>("/api/admin/colegios");
    setColegios(response);
  }

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        await Promise.all([loadUsers(), loadColegios()]);
      } catch {
        if (!mounted) return;
        setError("No se pudo cargar usuarios.");
      }
    }
    void load();
    return () => { mounted = false; };
  }, []);

  const filtered = activeFilter === "Todos" ? users : users.filter((u) => u.role === activeFilter);

  async function handleCreate(data: UserFormData): Promise<void> {
    setLoading(true);
    setMutError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = (await res.json()) as { error?: string };
        throw new Error(j.error ?? "Error al crear usuario");
      }
      await loadUsers();
      setModalCreate(false);
    } catch (e) {
      setMutError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  async function handleEdit(data: UserFormData): Promise<void> {
    if (!editTarget) return;
    setLoading(true);
    setMutError(null);
    try {
      const res = await fetch(`/api/admin/users/${editTarget.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const j = (await res.json()) as { error?: string };
        throw new Error(j.error ?? "Error al actualizar usuario");
      }
      await loadUsers();
      setModalEdit(false);
      setEditTarget(null);
    } catch (e) {
      setMutError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(): Promise<void> {
    if (!deleteTarget) return;
    setLoading(true);
    setMutError(null);
    try {
      const res = await fetch(`/api/admin/users/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) {
        const j = (await res.json()) as { error?: string };
        throw new Error(j.error ?? "Error al eliminar usuario");
      }
      await loadUsers();
      setModalDelete(false);
      setDeleteTarget(null);
    } catch (e) {
      setMutError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 flex flex-col space-y-10">
      {/* Header */}
      <div className="flex justify-between items-center bg-gray-50/50 p-8 rounded-[2rem] border border-gray-100">
        <div>
          <h1 className="text-3xl font-black font-[var(--font-outfit)] text-utem-dark tracking-tighter uppercase">
            Gestión de Usuarios
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px] mt-1">
            Control de acceso institucional Innova UTEM
          </p>
        </div>
        <button
          onClick={() => { setMutError(null); setModalCreate(true); }}
          className="bg-utem-dark text-white font-black px-8 py-4 rounded-2xl shadow-xl hover:bg-black hover:scale-105 transition-all text-xs uppercase tracking-widest flex items-center gap-2"
        >
          <UserPlusIcon /> Nuevo Usuario
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap px-2">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`text-[11px] font-black uppercase tracking-widest px-5 py-2 rounded-xl border-2 transition-all ${
              activeFilter === tab
                ? "bg-utem-dark text-white border-utem-dark"
                : "bg-gray-50 text-gray-400 border-gray-100 hover:border-utem-dark/30"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto px-2">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-gray-50">
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Identidad</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Rol Sistema</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Institución</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Estado</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm font-bold text-gray-400">
                  {error ?? "Sin usuarios para mostrar."}
                </td>
              </tr>
            ) : (
              filtered.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-6">
                    <div className="flex flex-col">
                      <span className="font-black text-utem-dark text-lg">{user.name}</span>
                      <span className="text-gray-400 font-bold text-xs flex items-center gap-1.5">
                        <MailIcon /> {user.email}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border-2 ${roleBadge[user.role]}`}>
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
                    <span className={`inline-flex items-center gap-2 text-[10px] font-black px-3 py-1.5 rounded-lg border ${statusBadge[user.status]}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusDot[user.status]}`} />
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-right flex items-center justify-end gap-4">
                    <button
                      onClick={() => {
                        setMutError(null);
                        setEditTarget(user);
                        setModalEdit(true);
                      }}
                      className="text-utem-innova/60 hover:text-utem-innova font-black text-[11px] uppercase tracking-widest transition-colors"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => {
                        setMutError(null);
                        setDeleteTarget(user);
                        setModalDelete(true);
                      }}
                      className="text-red-400 hover:text-red-600 font-black text-[11px] uppercase tracking-widest transition-colors"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {error && <p className="text-sm font-bold text-red-500">{error}</p>}

      {/* Create modal */}
      <Modal open={modalCreate} onClose={() => setModalCreate(false)} title="Nuevo Usuario" size="md">
        <UserForm
          initial={EMPTY_FORM}
          colegios={colegios}
          onSubmit={(data) => void handleCreate(data)}
          loading={loading}
          error={mutError}
        />
      </Modal>

      {/* Edit modal */}
      <Modal open={modalEdit} onClose={() => { setModalEdit(false); setEditTarget(null); }} title="Editar Usuario" size="md">
        {editTarget && (
          <UserForm
            initial={{
              name: editTarget.name,
              email: editTarget.email,
              role: editTarget.role,
              school: editTarget.school,
              status: editTarget.status,
            }}
            colegios={colegios}
            onSubmit={(data) => void handleEdit(data)}
            loading={loading}
            error={mutError}
          />
        )}
      </Modal>

      {/* Delete modal */}
      <Modal open={modalDelete} onClose={() => { setModalDelete(false); setDeleteTarget(null); }} title="Eliminar Usuario" size="sm">
        <div className="flex flex-col gap-6">
          <p className="text-base font-bold text-utem-dark">
            ¿Estás seguro de que deseas eliminar a{" "}
            <span className="font-black">{deleteTarget?.name}</span>?
            Esta acción no se puede deshacer.
          </p>
          {mutError && <p className="text-sm font-bold text-red-500">{mutError}</p>}
          <div className="flex gap-3">
            <button
              onClick={() => { setModalDelete(false); setDeleteTarget(null); }}
              className="flex-1 border-2 border-gray-200 text-gray-500 font-bold px-4 py-3 rounded-xl hover:border-gray-400 transition-all"
            >
              Cancelar
            </button>
            <button
              onClick={() => void handleDelete()}
              disabled={loading}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-3 rounded-xl shadow transition-all"
            >
              {loading ? "Eliminando…" : "Sí, eliminar"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
