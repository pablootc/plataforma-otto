import { PrismaClient } from "@prisma/client";
import { scryptSync, randomBytes } from "crypto";

function hashDemoPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const prisma = new PrismaClient();

async function main() {
  const userCount = await prisma.usuario.count();
  if (userCount > 0) {
    console.log("Seed skipped: database already has data.");
    return;
  }

  const profesor = await prisma.usuario.create({
    data: {
      nombre: "Profesor Demo",
      email: "profesor@otto.local",
      rol: "PROFESOR",
      estado: "ACTIVO",
      colegioNombre: "Colegio Piloto Central",
    },
  });

  await prisma.usuario.createMany({
    data: [
      {
        nombre: "Admin Demo",
        email: "admin@otto.local",
        rol: "ADMIN",
        estado: "ACTIVO",
        colegioNombre: "UTEM - Innova",
      },
      {
        nombre: "Agente Municipal",
        email: "m@1.cl",
        rol: "MUNICIPAL",
        estado: "ACTIVO",
        colegioNombre: "Municipalidad de Renca",
      },
    ],
  });

  const colegioPiloto = await prisma.colegio.create({
    data: {
      nombre: "Colegio Piloto Central",
      direccion: "Av. Los Libertadores 1234",
      comuna: "Renca",
    },
  });

  await prisma.colegio.createMany({
    data: [
      { nombre: "Escuela Capitán Pastene", direccion: "Calle Pastene 456", comuna: "Renca" },
      { nombre: "Instituto Cumbre de Cóndores", direccion: "Pasaje Cóndores 789", comuna: "Renca" },
    ],
  });

  const curso = await prisma.curso.create({
    data: {
      nombre: "6A",
      grado: "6",
      letra: "A",
      colegioId: colegioPiloto.id,
      profesorId: profesor.id,
    },
  });

  const kit1 = await prisma.kit.create({
    data: {
      kitId: "OTTO-0001",
      tipo: "OTTO DIY",
      colegioNombre: colegioPiloto.nombre,
      profesorEmail: profesor.email,
      cursoId: curso.id,
      estado: "ASIGNADO",
    },
  });

  await prisma.kit.create({
    data: {
      kitId: "OTTO-0002",
      tipo: "OTTO DIY",
      colegioNombre: colegioPiloto.nombre,
      profesorEmail: profesor.email,
      cursoId: curso.id,
      estado: "ASIGNADO",
    },
  });

  const evento = await prisma.evento.create({
    data: {
      nombre: "Mi Primer Robot — Jornada Piloto",
      ubicacion: "Gimnasio Colegio Piloto Central",
      descripcion: "Entrega de kits y taller introductorio de armado OTTO.",
      metaArmadoTotal: 5000,
      fechaFin: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  await prisma.eventoColegio.create({
    data: { eventoId: evento.id, colegioId: colegioPiloto.id },
  });

  const demoPasswordHash = hashDemoPassword("DEMO2026");

  const monitor = await prisma.monitor.create({
    data: {
      nombre: "Monitor Demo",
      email: "monitor@otto.local",
      eventoId: evento.id,
      accesoLogin: "mon-demo01",
      accesoPasswordHash: demoPasswordHash,
      accesoExpiraEn: evento.fechaFin ?? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      metaArmadoIndividual: 250,
    },
  });

  console.log("Monitor demo: login=mon-demo01 password=DEMO2026");

  await prisma.entregaKit.create({
    data: {
      eventoId: evento.id,
      kitUuid: kit1.id,
      monitorId: monitor.id,
      cursoId: curso.id,
    },
  });

  await prisma.kitInsignia.createMany({
    data: [
      { kitUuid: kit1.id, badgeId: "manual-abierto" },
      { kitUuid: kit1.id, badgeId: "constructor" },
    ],
  });

  await prisma.actividad.createMany({
    data: [
      {
        titulo: "Armado Básico de OTTO",
        tipo: "ARMADO",
        nivelEtario: "BASICA_INICIAL",
        duracionMin: 45,
        objetivo: "El estudiante identifica y ensambla las piezas fundamentales del robot OTTO.",
        activa: true,
      },
      {
        titulo: "Programación por Bloques: Movimiento",
        tipo: "CODIGO",
        nivelEtario: "BASICA_MEDIA",
        duracionMin: 60,
        objetivo: "El estudiante programa secuencias de movimiento usando bloques lógicos.",
        activa: true,
      },
      {
        titulo: "Desafío de Laberinto",
        tipo: "DESAFIO",
        nivelEtario: "BASICA_MEDIA",
        duracionMin: 90,
        objetivo: "El estudiante diseña un algoritmo para resolver un laberinto físico.",
        activa: true,
      },
      {
        titulo: "Fracciones con OTTO",
        tipo: "MATEMATICAS",
        nivelEtario: "BASICA_INICIAL",
        duracionMin: 50,
        objetivo: "El estudiante usa el desplazamiento del robot para representar fracciones.",
        activa: false,
      },
      {
        titulo: "Sensores y el Mundo Natural",
        tipo: "CIENCIAS",
        nivelEtario: "PARVULARIA",
        duracionMin: 30,
        objetivo: "El estudiante comprende cómo los sensores imitan órganos de los sentidos.",
        activa: true,
      },
    ],
  });

  await prisma.recurso.createMany({
    data: [
      { titulo: "Manual OTTO Introducción", categoria: "Manuales y Guías", nivelEtario: "Sexto año", url: "/recursos/manual-otto", tipoMime: "application/pdf", tamano: "4.2 MB", downloads: 1250 },
      { titulo: "Tutorial Primeros Pasos con OTTO", categoria: "Tutoriales", nivelEtario: "Sexto año", url: "/recursos/tutorial-primeros-pasos", tipoMime: "application/pdf", tamano: "2.8 MB", downloads: 980 },
      { titulo: "Guía de Programación por Bloques", categoria: "Manuales y Guías", nivelEtario: "Sexto año", url: "/recursos/guia-bloques", tipoMime: "application/pdf", tamano: "3.5 MB", downloads: 640 },
      { titulo: "Solución de Problemas Comunes", categoria: "Manuales y Guías", nivelEtario: "Docentes", url: "/recursos/solucion-problemas", tipoMime: "application/pdf", tamano: "1.8 MB", downloads: 420 },
      { titulo: "Actividades Extra Nivel Avanzado", categoria: "Tutoriales", nivelEtario: "Sexto año", url: "/recursos/actividades-extra", tipoMime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", tamano: "2.1 MB", downloads: 356 },
      { titulo: "Planificación Semanal (Mes 1)", categoria: "Manuales y Guías", nivelEtario: "Docentes", url: "/recursos/planificacion-mes1", tipoMime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", tamano: "1.1 MB", downloads: 840 },
    ],
  });

  await prisma.auditoria.createMany({
    data: [
      { usuarioUid: "admin@otto.local", accion: "Inicio de sesion", ip: "127.0.0.1" },
      { usuarioUid: "profesor@otto.local", accion: "Inicio de sesion", ip: "127.0.0.1" },
    ],
  });

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
