"use client";

import Link from "next/link";
import { useState } from "react";

interface Alumno {
  id: string;
  nombre: string;
  apellidos: string;
}

interface Curso {
  id: string;
  grado: string;
  letra?: string;
  alumnos: Alumno[];
}

interface Colegio {
  id: string;
  nombre: string;
  direccion: string;
  cursos: Curso[];
}

export default function AdminDashboard() {
  const [colegios, setColegios] = useState<Colegio[]>([]);
  
  // Estados para modales de colegio
  const [showColegioForm, setShowColegioForm] = useState(false);
  const [colegioForm, setColegioForm] = useState({ nombre: "", direccion: "" });
  
  // Estados para modales de curso
  const [showCursoForm, setShowCursoForm] = useState(false);
  const [selectedColegioId, setSelectedColegioId] = useState<string | null>(null);
  const [cursoForm, setCursoForm] = useState({ grado: "", letra: "" });
  
  // Estados para modales de alumno
  const [showAlumnoForm, setShowAlumnoForm] = useState(false);
  const [selectedCursoId, setSelectedCursoId] = useState<string | null>(null);
  const [alumnoForm, setAlumnoForm] = useState({ nombre: "", apellidos: "" });

  // Funciones para Colegios
  const handleAddColegio = () => {
    if (!colegioForm.nombre || !colegioForm.direccion) return;
    
    const newColegio: Colegio = {
      id: Date.now().toString(),
      nombre: colegioForm.nombre,
      direccion: colegioForm.direccion,
      cursos: []
    };
    
    setColegios([...colegios, newColegio]);
    setColegioForm({ nombre: "", direccion: "" });
    setShowColegioForm(false);
  };

  const handleDeleteColegio = (id: string) => {
    setColegios(colegios.filter(c => c.id !== id));
  };

  // Funciones para Cursos
  const handleAddCurso = () => {
    if (!cursoForm.grado || !selectedColegioId) return;
    
    const newCurso: Curso = {
      id: Date.now().toString(),
      grado: cursoForm.grado,
      letra: cursoForm.letra || undefined,
      alumnos: []
    };
    
    setColegios(colegios.map(c => 
      c.id === selectedColegioId 
        ? { ...c, cursos: [...c.cursos, newCurso] }
        : c
    ));
    
    setCursoForm({ grado: "", letra: "" });
    setShowCursoForm(false);
    setSelectedColegioId(null);
  };

  const handleDeleteCurso = (colegioId: string, cursoId: string) => {
    setColegios(colegios.map(c => 
      c.id === colegioId 
        ? { ...c, cursos: c.cursos.filter(cu => cu.id !== cursoId) }
        : c
    ));
  };

  // Funciones para Alumnos
  const handleAddAlumno = () => {
    if (!alumnoForm.nombre || !alumnoForm.apellidos || !selectedCursoId) return;
    
    const newAlumno: Alumno = {
      id: Date.now().toString(),
      nombre: alumnoForm.nombre,
      apellidos: alumnoForm.apellidos
    };
    
    setColegios(colegios.map(c => ({
      ...c,
      cursos: c.cursos.map(cu =>
        cu.id === selectedCursoId
          ? { ...cu, alumnos: [...cu.alumnos, newAlumno] }
          : cu
      )
    })));
    
    setAlumnoForm({ nombre: "", apellidos: "" });
    setShowAlumnoForm(false);
    setSelectedCursoId(null);
  };

  const handleDeleteAlumno = (cursoId: string, alumnoId: string) => {
    setColegios(colegios.map(c => ({
      ...c,
      cursos: c.cursos.map(cu =>
        cu.id === cursoId
          ? { ...cu, alumnos: cu.alumnos.filter(a => a.id !== alumnoId) }
          : cu
      )
    })));
  };

  const getCursoInfo = (curso: Curso) => {
    return curso.letra ? `${curso.grado}${curso.letra}` : curso.grado;
  };

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-utem-gray text-utem-dark py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-[var(--font-outfit)] text-4xl sm:text-5xl font-black text-utem-dark">
            Dashboard Hub
          </h1>
          <Link
            href="/hub/login/hub"
            className="bg-orange-500 text-white font-bold px-6 py-3 rounded-full hover:bg-orange-600 transition-colors"
          >
            Cerrar sesión
          </Link>
        </div>

        {/* Botón para agregar colegio */}
        <button
          onClick={() => setShowColegioForm(true)}
          className="mb-8 bg-orange-500 text-white font-black text-lg px-8 py-4 rounded-2xl sm:rounded-[2rem] shadow-lg hover:bg-orange-600 hover:-translate-y-0.5 transition-all active:scale-[0.99]"
        >
          + Agregar Colegio
        </button>

        {/* Modal crear colegio */}
        {showColegioForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-orange-400/10">
              <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-6 text-utem-dark">Nuevo Colegio</h2>
              
              <input
                type="text"
                placeholder="Nombre del colegio"
                value={colegioForm.nombre}
                onChange={(e) => setColegioForm({ ...colegioForm, nombre: e.target.value })}
                className="w-full bg-utem-gray border-4 border-transparent focus:border-orange-600 rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
              />
              
              <input
                type="text"
                placeholder="Dirección"
                value={colegioForm.direccion}
                onChange={(e) => setColegioForm({ ...colegioForm, direccion: e.target.value })}
                className="w-full bg-utem-gray border-4 border-transparent focus:border-orange-600 rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-6 font-semibold text-utem-dark outline-none transition-colors"
              />
              
              <div className="flex gap-4">
                <button
                  onClick={() => setShowColegioForm(false)}
                  className="flex-1 bg-gray-300 text-utem-dark font-bold px-6 py-3 rounded-2xl hover:bg-gray-400 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAddColegio}
                  className="flex-1 bg-orange-500 text-white font-bold px-6 py-3 rounded-2xl hover:bg-orange-600 transition-colors"
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Listado de colegios */}
        <div className="space-y-6">
          {colegios.length === 0 ? (
            <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-8 text-center border-4 border-orange-400/10">
              <p className="text-gray-500 text-lg font-medium">No hay colegios registrados. ¡Agrega uno para comenzar!</p>
            </div>
          ) : (
            colegios.map(colegio => (
              <div key={colegio.id} className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-6 sm:p-8 border-4 border-orange-400/10">
                {/* Encabezado del colegio */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex-1">
                    <h2 className="font-[var(--font-outfit)] text-2xl sm:text-3xl font-black text-utem-dark mb-2">
                      {colegio.nombre}
                    </h2>
                    <p className="text-utem-dark/60 font-medium">📍 {colegio.direccion}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteColegio(colegio.id)}
                    className="ml-4 bg-red-500 text-white font-bold px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                  >
                    Eliminar
                  </button>
                </div>

                {/* Botón para agregar curso */}
                <button
                  onClick={() => {
                    setSelectedColegioId(colegio.id);
                    setShowCursoForm(true);
                  }}
                  className="mb-6 bg-orange-500 text-white font-bold text-base px-6 py-3 rounded-2xl sm:rounded-[1.5rem] hover:bg-orange-600 transition-colors"
                >
                  + Agregar Curso
                </button>

                {/* Listado de cursos */}
                {colegio.cursos.length === 0 ? (
                  <p className="text-gray-400 text-center py-4 italic">No hay cursos en este colegio</p>
                ) : (
                  <div className="space-y-4">
                    {colegio.cursos.map(curso => (
                      <div key={curso.id} className="bg-orange-50 rounded-xl border-4 border-orange-200 p-5">
                        {/* Encabezado del curso */}
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-[var(--font-outfit)] text-xl font-bold text-utem-dark">
                            Curso: {getCursoInfo(curso)}
                          </h3>
                          <button
                            onClick={() => handleDeleteCurso(colegio.id, curso.id)}
                            className="bg-red-500 text-white font-bold px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition-colors"
                          >
                            Eliminar
                          </button>
                        </div>

                        {/* Botón para agregar alumno */}
                        <button
                          onClick={() => {
                            setSelectedCursoId(curso.id);
                            setShowAlumnoForm(true);
                          }}
                          className="mb-4 bg-orange-500 text-white font-bold text-sm px-4 py-2 rounded-xl hover:bg-orange-600 transition-colors"
                        >
                          + Agregar Alumno
                        </button>

                        {/* Listado de alumnos */}
                        {curso.alumnos.length === 0 ? (
                          <p className="text-gray-400 text-sm italic">No hay alumnos en este curso</p>
                        ) : (
                          <div className="bg-white rounded-lg p-4 space-y-3">
                            {curso.alumnos.map(alumno => (
                              <div key={alumno.id} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                                <span className="font-semibold text-utem-dark">
                                  {alumno.nombre} {alumno.apellidos}
                                </span>
                                <button
                                  onClick={() => handleDeleteAlumno(curso.id, alumno.id)}
                                  className="text-red-500 hover:text-red-700 font-bold text-sm"
                                >
                                  Eliminar
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal crear curso */}
      {showCursoForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-orange-400/10">
            <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-6 text-utem-dark">Nuevo Curso</h2>
            
            <input
              type="text"
              placeholder="Grado (ej: 1, 2, 3...)"
              value={cursoForm.grado}
              onChange={(e) => setCursoForm({ ...cursoForm, grado: e.target.value })}
              className="w-full bg-utem-gray border-4 border-transparent focus:border-orange-600 rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
            />
            
            <input
              type="text"
              placeholder="Letra (opcional, ej: A, B, C...)"
              value={cursoForm.letra}
              onChange={(e) => setCursoForm({ ...cursoForm, letra: e.target.value })}
              className="w-full bg-utem-gray border-4 border-transparent focus:border-orange-600 rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-6 font-semibold text-utem-dark outline-none transition-colors"
            />
            
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowCursoForm(false);
                  setSelectedColegioId(null);
                  setCursoForm({ grado: "", letra: "" });
                }}
                className="flex-1 bg-gray-300 text-utem-dark font-bold px-6 py-3 rounded-2xl hover:bg-gray-400 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddCurso}
                className="flex-1 bg-orange-500 text-white font-bold px-6 py-3 rounded-2xl hover:bg-orange-600 transition-colors"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal crear alumno */}
      {showAlumnoForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-orange-400/10">
            <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-6 text-utem-dark">Nuevo Alumno</h2>
            
            <input
              type="text"
              placeholder="Nombre"
              value={alumnoForm.nombre}
              onChange={(e) => setAlumnoForm({ ...alumnoForm, nombre: e.target.value })}
              className="w-full bg-utem-gray border-4 border-transparent focus:border-orange-600 rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
            />
            
            <input
              type="text"
              placeholder="Apellidos"
              value={alumnoForm.apellidos}
              onChange={(e) => setAlumnoForm({ ...alumnoForm, apellidos: e.target.value })}
              className="w-full bg-utem-gray border-4 border-transparent focus:border-orange-600 rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-6 font-semibold text-utem-dark outline-none transition-colors"
            />
            
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowAlumnoForm(false);
                  setSelectedCursoId(null);
                  setAlumnoForm({ nombre: "", apellidos: "" });
                }}
                className="flex-1 bg-gray-300 text-utem-dark font-bold px-6 py-3 rounded-2xl hover:bg-gray-400 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddAlumno}
                className="flex-1 bg-orange-500 text-white font-bold px-6 py-3 rounded-2xl hover:bg-orange-600 transition-colors"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
