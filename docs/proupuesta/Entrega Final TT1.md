# Entrega Final TT1
## Desarrollo plataforma OTTO Robot en el HUB Innova

**Universidad Tecnológica Metropolitana**
Facultad de Ingeniería — Escuela de Informática y Computación

---

| | |
|---|---|
| **Profesor Guía** | Víctor Heughes Escobar Jeria |
| | Ingeniero Civil en Computación |
| | Dr. en Sistemas Inteligentes |
| | vescobar@utem.cl |
| **Estudiantes** | Felipe Andres Rojas Muñoz — f.rojam@utem.cl |
| | Pablo Alfredo Tapia Curimil — ptapiac@utem.cl |
| | Matías Marcelo Villarroel Benavente — mvillarroelb@utem.cl |
| | Estudiantes de Ingeniería Civil en Computación con mención en informática |

---

## Tabla de Contenidos

1. Capítulo 1: Antecedentes Generales
   - 1.1 Descripción del proyecto de título
   - 1.2 Objetivos
     - 1.2.1 Objetivo General
     - 1.2.2 Objetivos Específicos
   - 1.3 Alcances y limitaciones
     - 1.3.1 Alcances
     - 1.3.2 Limitaciones
   - 1.4 Metodología del proyecto
     - 1.4.1 Organización interna y roles
     - 1.4.2 Herramientas de apoyo
   - 1.5 Recursos
     - 1.5.1 Bases de datos y bibliografía
     - 1.5.2 Conjunto de datos
     - 1.5.3 Software y herramientas de desarrollo
     - 1.5.4 Infraestructura en la nube
   - 1.6 Metodología y Planificación del Proyecto
     - 1.6.1 Metodología de Trabajo (Semestre 1: Elaboración de Propuesta)
     - 1.6.2 Plan de Ejecución Futuro (Semestre 2: Desarrollo)
2. Capítulo 2: Análisis y Propuesta de Solución
   - 2.1 Contexto General
     - 2.1.1 Rol del Hub de Innovación InnovaUTEM
     - 2.1.2 Vinculación territorial con la comuna de Renca
   - 2.2 Antecedentes del Robot OTTO DIY
   - 2.3 Entorno educativo y tecnológico
   - 2.4 Limitaciones y oportunidades identificadas
   - 2.5 Síntesis del Análisis y Justificación de la Solución
   - 2.6 Arquitectura de la Plataforma
     - 2.6.1 Justificación Tecnológica
   - 2.7 Diseño de Módulos (Vistas de Usuario)
     - 2.7.1 Prototipos de Interfaz (Diseño UI de la Plataforma)
     - 2.7.2 Vista Estudiante
     - 2.7.3 Vista Profesor
     - 2.7.4 Vista Agente Municipal
     - 2.7.5 Vista Administrador (Innova UTEM)
   - 2.8 Diseño de la Experiencia (UX/UI)
   - 2.9 Modelo de Datos
     - 2.9.1 Diagrama Entidad-Relación (PostgreSQL)
     - 2.9.2 Esquema NoSQL (MongoDB)

---

## Resumen

Actualmente, Innova UTEM junto a la Municipalidad de Renca desarrollan la actividad "Mi Primer Robot", cuyo propósito es introducir a estudiantes de sexto básico de la comuna en el mundo de la robótica y la programación a través de jornadas de capacitación. En dichas jornadas, los estudiantes aprenden a armar y programar el robot OTTO DIY, enviándole instrucciones y explorando principios básicos de STEM.

En el marco de esta iniciativa surge la necesidad de contar con una plataforma digital que permita centralizar y organizar la información para los distintos actores involucrados. Por un lado, los funcionarios municipales requieren acceder a métricas que reflejen el impacto del proyecto en la comunidad escolar. A su vez, los integrantes de Innova UTEM necesitan gestionar y dar seguimiento al desarrollo de las actividades. Por otra parte, los profesores podrán disponer de recursos pedagógicos vinculados a sus materias, adaptados al uso del robot, mientras que los estudiantes tendrán acceso a actividades y desafíos interactivos. Además, la plataforma incorporará un chatbot de asistencia orientado a resolver dudas frecuentes relacionadas con el armado y la programación del robot, facilitando así la continuidad de las clases y fortaleciendo la integración de la robótica en el proceso educativo.

**Palabras clave:** Robot OTTO DIY, chatbot, plataforma.

---

## Capítulo 1: Antecedentes Generales

### 1.1 Descripción del proyecto de título

El proyecto de título consiste en desarrollar una plataforma digital orientada a dar seguimiento al uso de los robots OTTO DIY en el marco de la iniciativa "Mi Primer Robot". El propósito principal es registrar y analizar el nivel de interacción de los estudiantes con la plataforma después de las jornadas de capacitación, con el fin de identificar el interés demostrado en la robótica y la programación. Esta información permitirá a la municipalidad potenciar a los niños y niñas más motivados mediante su integración en actividades futuras relacionadas con STEM, programación y robótica educativa.

La plataforma contempla la creación de cuatro vistas de usuario, cada una adaptada a las necesidades de los distintos actores:

- **Vista Estudiante:** acceso mediante un ID de kit, sin necesidad de credenciales personales, siguiendo la Ley 21.719 que regula la Protección y el Tratamiento de los Datos Personales y Crea la Agencia de Protección de Datos Personales. Permitirá a los niños explorar actividades, desafíos y contenidos interactivos.
- **Vista Profesor:** acceso con su rol correspondiente, con disponibilidad de recursos pedagógicos y un chatbot de asistencia basado en LLM, que guiará en el uso y programación del robot OTTO DIY.
- **Vista Agente Municipal:** panel con estadísticas y métricas de uso (frecuencia de conexión, constancia en la participación y actividades completadas) para medir el impacto de la actividad en la comunidad escolar.
- **Vista Administrador (Innova UTEM):** funcionalidades de gestión de usuarios, kits, actividades y políticas de la plataforma, además de la posibilidad de auditar el sistema.

Con este diseño, la plataforma no solo busca apoyar el proceso pedagógico en el aula, sino también crear una base de información estratégica que facilite la toma de decisiones respecto a la continuidad y expansión de iniciativas de robótica educativa en la comuna.

---

### 1.2 Objetivos

#### 1.2.1 Objetivo General

Desarrollar una plataforma para la gestión y análisis de datos recopilados de la actividad "Mi primer robot", además de integrar actividades para los estudiantes y recursos pedagógicos relacionados a las distintas materias impartidas por los profesores en los colegios de la comuna.

#### 1.2.2 Objetivos Específicos

Para alcanzar el objetivo general se deberá cumplir con los siguientes puntos:

- Analizar e implementar los requerimientos considerando cada uno de los perfiles de usuario.
- Diseñar la arquitectura del sistema de modo que esta sea escalable, segura y con acceso diferenciado a los contenidos.
- Implementar un módulo educativo que registre métricas, ofrezca actividades interactivas para estudiantes e integre recursos pedagógicos para profesores.
- Validar la plataforma mediante pruebas piloto con usuarios finales y ajustar el sistema de acuerdo con los resultados obtenidos.

---

### 1.3 Alcances y limitaciones

#### 1.3.1 Alcances

- Gestión centralizada de actividades y métricas, incluyendo datos como número de estudiantes participantes, actividades completadas, tiempo de uso y nivel de participación por curso o colegio.
- Recursos pedagógicos y chatbot para profesores.
- Dashboard de métricas para funcionarios municipales.
- Implementación acotada a la comuna de Renca.

#### 1.3.2 Limitaciones

- No almacenamiento de datos personales sensibles.
- Dependencia de conectividad a internet.

---

### 1.4 Metodología del proyecto

Para este proyecto se utilizará la metodología ágil de Scrum, la cual contará con la siguiente organización:

- **Planificación:** Considera actividades como el relevamiento inicial de la información, la investigación, el análisis de los requerimientos, la construcción del alcance y la elaboración del informe de propuesta.
- **Ejecución y control:** La ejecución contempla un ciclo iterativo compuesto por sprints, en los cuales se realizan actividades de interpretación de requerimientos, planificación, desarrollo, pruebas y retroalimentación, culminando cada ciclo con una entrega incremental validada.
- **Cierre:** Etapa final del proyecto, la cual considera solo la entrega del informe final.

#### 1.4.1 Organización interna y roles

El equipo de trabajo se organizará bajo roles definidos:

- **Scrum Master:** Matías Villarroel
- **Equipo de desarrollo:** Felipe Rojas, Pablo Tapia
- **Profesor Guía:** Víctor Escobar
- **Product Owner:** Equipo InnovaUTEM

Se establecerán reuniones periódicas con el equipo de desarrollo para seguimiento y coordinación, y reuniones de planificación cada dos semanas con el profesor guía y product owner, permitiendo así identificar riesgos y ajustar tareas en base a la retroalimentación recibida. Además de reuniones extraordinarias ante hitos críticos según se requieran.

#### 1.4.2 Herramientas de apoyo

Para materializar la metodología, se utilizan herramientas digitales que potencian la colaboración y la eficacia:

- **Comunicación:** Google Meet, correo electrónico, WhatsApp y Discord.
- **Colaboración:** Overleaf para documentación, VSCode para desarrollo de software, Google Sheets y GitHub para control de versiones.
- **Gestión:** Trello, Google Calendar y Drive para organización y almacenamiento de información compartida.

---

### 1.5 Recursos

#### 1.5.1 Bases de datos y bibliografía

- **Bases académicas:** Información entregada por InnovaUTEM y lo publicado por HP en el sitio web www.ottodiy.com.
- **Normativa legal:** Ley 19.628 y Ley 21.719 sobre protección de datos personales, así como lineamientos internacionales de buenas prácticas en privacidad y educación digital.

#### 1.5.2 Conjunto de datos

- Datos obtenidos del uso de la plataforma (interacciones de estudiantes mediante el ID de kit, actividades completadas y métricas de constancia).
- Información levantada en pruebas piloto con estudiantes y profesores.
- Simulación de métricas iniciales para validar el correcto funcionamiento de la plataforma.

#### 1.5.3 Software y herramientas de desarrollo

- **Frontend y Backend:** Next.js + React para la interfaz de usuario; Java para la capa de servicios.
- **Bases de datos:** Firebase para el registro de cuentas, PostgreSQL para datos transaccionales y MongoDB para telemetría y registros del chatbot.
- **Chatbot LLM:** Integración mediante la API de OpenAI u otro proveedor compatible.
- **Control de versiones:** GitHub.
- **Gestión de proyectos:** Trello bajo metodología ágil (Scrum).
- **Diseño de interfaces:** Figma.
- **IDE y editores:** VSCode.
- **Productividad:** Microsoft Office (Word, Excel, PowerPoint) y Trello.

#### 1.5.4 Infraestructura en la nube

- Vercel para el despliegue del frontend (Next.js).
- Render para el despliegue del backend.
- Cloudflare para CDN, DNS y certificados SSL/TLS.

---

### 1.6 Metodología y Planificación del Proyecto

#### 1.6.1 Metodología de Trabajo (Semestre 1: Elaboración de Propuesta)

La metodología ágil Scrum fue la base para la organización del trabajo. El Product Owner (Equipo InnovaUTEM) y el Profesor Guía validaron los entregables de cada ciclo. El trabajo se dividió en los siguientes sprints:

**Sprint 1: Investigación y Planteamiento**
- Objetivo: Definir el problema, objetivos, alcances y analizar el estado del arte.
- Entregables: Capítulo 1 y Capítulo 2 completados.

**Sprint 2: Diseño de la Solución**
- Objetivo: Diseñar la arquitectura de la plataforma y el modelo de datos.
- Entregables: Capítulo 3 completado.

**Sprint 3: Planificación y Cierre**
- Objetivo: Definir la planificación del proyecto, la validación y conclusiones.
- Entregables: Capítulos 4, 5 y 6 completados.

#### 1.6.2 Plan de Ejecución Futuro (Semestre 2: Desarrollo)

**Sprint 0: Configuración del Entorno**
- Creación de repositorios GitHub y estrategia GitFlow.
- Configuración CI/CD en Vercel y Render.
- Configuración de PostgreSQL, MongoDB y Firebase Auth.

**Sprint 1: Fundación y Administración**
- Backend con CRUD de Usuarios y Kits.
- Interfaz de Administración básica.

**Sprint 2: Módulo Estudiante y Actividades**
- Acceso mediante ID de Kit.
- UI para ver y completar actividades.

**Sprint 3: Módulo Profesor y Chatbot**
- UI del profesor.
- Repositorio pedagógico.
- Chatbot conectado a OpenAI.

**Sprint 4: Métricas y Vista Municipal**
- Dashboard municipal con estadísticas.
- Registro de telemetría en MongoDB.

---

## Capítulo 2: Análisis y Propuesta de Solución

### 2.1 Contexto General

El proyecto OTTO Robot se desarrolla bajo el ecosistema de innovación de la Universidad Tecnológica Metropolitana, a través del hub InnovaUTEM, cuyo propósito es impulsar la innovación y la transferencia tecnológica con impacto social. InnovaUTEM opera mediante un modelo distribuido de innovación, con nodos activos como "La Fábrica de Renca", el ProteinLab y el nodo central ubicado en Dieciocho 146, Santiago Centro, los cuales permiten articular distintos proyectos colaborativos entre la universidad, el territorio y el sector público.

Bajo este contexto surge la iniciativa "Mi primer robot", un trabajo colaborativo entre la I. Municipalidad de Renca e InnovaUTEM, como parte del plan integral Crecer en Renca, el cual está enfocado en el bienestar y desarrollo educativo de niños, niñas y adolescentes de la comuna. Este programa busca introducir tempranamente la educación STEM mediante la robótica educativa, la programación y el pensamiento computacional, promoviendo el aprendizaje activo y la resolución creativa de problemas.

La ejecución del proyecto involucra una red de colaboración interinstitucional compuesta por estudiantes de la UTEM, quienes actúan como monitores, además de estudiantes de enseñanza media del Instituto Cumbre de Cóndores de Renca, quienes cumplen el rol de ayudantes de los monitores, formando de esta manera una sinergia que permite fomentar el aprendizaje colaborativo entre pares y así fortalecer el vínculo entre la universidad, los establecimientos escolares y la comunidad local.

Durante los años 2024 y 2025, este programa alcanzó una participación de aproximadamente 2000 estudiantes de sexto básico de la comuna. Las actividades se desarrollan en el Gimnasio Municipal de Renca Poniente, donde los participantes aprenden el armado y la programación del robot OTTO DIY, un robot interactivo y de código abierto que puede construirse y programarse mediante bloques visuales.

#### 2.1.1 Rol del Hub de Innovación InnovaUTEM

El Hub de Innovación de la Universidad Tecnológica Metropolitana, conocido como InnovaUTEM, cumple un rol central en la gestación, articulación y ejecución de proyectos orientados a la innovación social, la tecnología educativa y la transferencia de conocimiento hacia el territorio. Este espacio funciona como un laboratorio de co-creación donde convergen estudiantes, académicos, organizaciones públicas y actores comunitarios para desarrollar soluciones tecnológicas con impacto real.

InnovaUTEM opera bajo un modelo distribuido, con nodos que facilitan la ejecución de actividades formativas, experimentales y de prototipado, tales como la Fábrica de Renca y ProteinLab UTEM, además de su sede principal ubicada en calle Dieciocho 146. Esta infraestructura permite que proyectos como Mi Primer Robot cuenten con espacios de trabajo adecuadamente equipados para el desarrollo de talleres, capacitaciones, prototipos y experiencias inmersivas en robótica educativa.

Dentro del programa Mi Primer Robot, el Hub InnovaUTEM no solo facilita la infraestructura tecnológica, sino que actúa como articulador entre la universidad, la Municipalidad de Renca y los establecimientos educacionales de la comuna. Esto permite que los talleres de armado y programación del robot OTTO se planifiquen y ejecuten de manera colaborativa, asegurando que la experiencia formativa llegue a un número creciente de estudiantes cada año.

#### 2.1.2 Vinculación territorial con la comuna de Renca

La comuna de Renca ha sido un aliado estratégico para la implementación del programa Mi Primer Robot, enmarcado en el plan comunal Crecer en Renca. A través de esta colaboración, se han desarrollado talleres presenciales en espacios comunitarios, particularmente en el Gimnasio Municipal de Renca Poniente, donde niños y niñas de sexto básico aprenden a construir y programar su propio robot OTTO.

Estas actividades han permitido acercar la educación STEM a miles de estudiantes en un contexto accesible y significativo, integrando el aprendizaje tecnológico con el desarrollo comunitario. La presencia activa del municipio, los equipos educativos locales y la comunidad escolar ha fortalecido la continuidad del programa, generando un ecosistema de aprendizaje donde la robótica se utiliza como herramienta para la participación, la autonomía y el pensamiento crítico.

---

### 2.2 Antecedentes del Robot OTTO DIY

El proyecto OTTO DIY tuvo su origen en el año 2016, cuando su fundador, el ingeniero en diseño Camilo Parra Palacio, trabajaba para una empresa multinacional de fabricación de juguetes inflables. Durante ese período, concibió la idea de desarrollar un robot accesible para todo público, la cual comenzó a materializarse en el primer hackerspace de China. En dicho espacio colaborativo, Parra Palacio observó que la mayoría de los robots de bricolaje existentes estaban orientados a profesionales del área tecnológica y resultaban poco comprensibles o costosos para el público general. A partir de esa constatación, surgió la iniciativa de crear un robot que pudiera ser armado y programado fácilmente por personas de todas las edades, dando así origen a OTTO.

Desde entonces, el robot OTTO ha sido adoptado en distintos países debido a su diseño de fácil ensamblaje, su bajo costo y su filosofía de replicabilidad bajo el lema "Hágalo usted mismo". Actualmente, OTTO DIY tiene su sede en la República Checa, país reconocido históricamente por su contribución al desarrollo del concepto de "robot" y a la fabricación de impresoras 3D de código abierto.

OTTO se ha consolidado como una herramienta educativa de gran valor, dado que promueve el desarrollo del pensamiento crítico, el meta-aprendizaje y la mentalidad de crecimiento en niños, niñas y jóvenes. En una sociedad cada vez más digitalizada, este tipo de iniciativas fomenta la adquisición de habilidades STEM, esenciales para afrontar los desafíos tecnológicos del siglo XXI.

En cuanto a su filosofía open source, tanto el código como el hardware de OTTO son de libre acceso, lo que permite a las personas modificar, compartir y mejorar los proyectos derivados de la plataforma. Esta apertura impulsa la colaboración global, la creatividad y la innovación tecnológica, fortaleciendo así el aprendizaje colectivo y la cultura del conocimiento compartido.

---

### 2.3 Entorno educativo y tecnológico

Actualmente, el programa "Mi Primer Robot" se ejecuta en modalidad presencial, concentrando sus actividades principales durante las jornadas del evento. En estas instancias, los participantes reciben orientación técnica por parte de los monitores, junto con material de apoyo impreso que incluye dos folletos: uno enfocado en el armado del robot y otro en su programación. Sin embargo, una vez finalizado el evento, el proceso de aprendizaje queda limitado a estos recursos y a los enlaces externos disponibles en la página web existente, la cual solo redirige a sitios oficiales del robot OTTO DIY, sin ofrecer contenidos propios ni mecanismos de seguimiento.

El enfoque pedagógico del programa se sustenta en el modelo STEAM (Ciencia, Tecnología, Ingeniería, Arte y Matemáticas), que promueve el aprendizaje práctico mediante la experimentación, la creatividad y la exploración. Este modelo fomenta el desarrollo del pensamiento crítico, la autonomía y la resolución de problemas desde una perspectiva interdisciplinaria, permitiendo a los estudiantes aplicar conceptos abstractos en un contexto tangible y lúdico.

Pese al valor formativo del evento, la falta de una infraestructura tecnológica que respalde el aprendizaje posterior impide garantizar la continuidad del proceso educativo. Actualmente, no se cuenta con una plataforma institucional que centralice los recursos pedagógicos, registre el progreso de los usuarios o facilite la interacción entre estudiantes, monitores y docentes. Esta situación limita el alcance y el impacto del programa, especialmente en su capacidad para mantener el interés de los participantes más motivados e identificar tempranamente talentos en el área de la robótica y la programación.

---

### 2.4 Limitaciones y oportunidades identificadas

El análisis del estado actual del programa evidencia diversas brechas que dificultan su consolidación como una estrategia educativa sostenible a largo plazo. La principal limitación radica en la ausencia de un sistema digital de seguimiento y aprendizaje continuo, lo que impide recopilar información sobre los estudiantes más interesados en continuar explorando el área tecnológica y dificulta el diseño de estrategias de acompañamiento personalizadas.

Asimismo, la falta de integración con el cuerpo docente de los establecimientos educativos reduce las posibilidades de vincular el uso del robot OTTO con el desarrollo de contenidos curriculares de distintas asignaturas. De este modo, se desaprovecha la oportunidad de incorporar la robótica como una herramienta transversal de apoyo pedagógico, capaz de potenciar la comprensión de conceptos de ciencias, matemáticas o tecnología a través de la práctica.

No obstante, este escenario también presenta oportunidades claras de mejora. La implementación de una plataforma web educativa permitiría ampliar el alcance del programa, ofrecer materiales de autoaprendizaje y establecer mecanismos de seguimiento para evaluar la participación y el progreso de los estudiantes. Además, la incorporación de un módulo orientado a docentes facilitaría la creación de experiencias de aprendizaje contextualizadas y colaborativas, promoviendo la integración efectiva de la robótica educativa en el aula.

En este sentido, la creación de una plataforma propia representa un paso estratégico hacia la consolidación del programa "Mi Primer Robot" como un modelo replicable de innovación educativa, alineado con los principios de vinculación territorial, desarrollo STEM y transformación digital impulsados por InnovaUTEM y la Universidad Tecnológica Metropolitana.

---

### 2.5 Síntesis del Análisis y Justificación de la Solución

El diagnóstico del estado actual evidenció que, si bien el programa Mi Primer Robot posee un impacto significativo en el territorio y una sólida base formativa en robótica educativa, carece de una infraestructura tecnológica que permita extender el aprendizaje más allá de las sesiones presenciales. La ausencia de una plataforma digital dificulta el seguimiento del progreso, la integración curricular por parte de los docentes y la posibilidad de mantener un acompañamiento continuo para los estudiantes más motivados.

Asimismo, se identificó la necesidad de contar con un sistema que resguarde la privacidad de los menores, facilite la gestión interinstitucional (UTEM–Municipalidad–Escuelas) y permita medir el impacto real del programa mediante analíticas confiables.

A partir de estas brechas, se propone el diseño e implementación de una plataforma web educativa específicamente desarrollada para el ecosistema OTTO Robot. Dicha plataforma busca consolidar la continuidad formativa, ofrecer recursos pedagógicos contextualizados y habilitar un monitoreo seguro y eficiente del aprendizaje.

---

### 2.6 Arquitectura de la Plataforma

La solución propuesta se basa en una arquitectura de servicios desacoplada, diseñada para optimizar la escalabilidad, mantenibilidad y seguridad. Esta arquitectura separa claramente la interfaz de usuario (Frontend) de la lógica (Backend).

- **Frontend (Cliente):** Se desarrollará como una Aplicación de Página Única utilizando Next.js (React). Esta aplicación será estática y dinámica (híbrida), consumirá los datos desde la API del backend y se desplegará en Vercel.

- **Backend (Servidor):** Se implementará una API RESTful robusta utilizando Java (con el framework Spring Boot). Esta API manejará toda la lógica de negocio, la gestión de usuarios y la comunicación con las bases de datos. Se desplegará en Render, una plataforma PaaS que facilita el despliegue de servicios.

- **Bases de Datos:** Se utilizará un enfoque políglota:
  - **PostgreSQL:** Base de datos relacional principal para almacenar datos transaccionales estructurados, como usuarios (profesores, administradores), kits, colegios, cursos, actividades y el progreso de los estudiantes.
  - **MongoDB:** Base de datos NoSQL para almacenar datos no estructurados o semi-estructurados, específicamente la telemetría de uso de la plataforma y los registros (logs) de las interacciones con el chatbot.
  - **Firebase Authentication:** Para gestionar de forma segura la autenticación y autorización de los perfiles de Profesor, Agente Municipal y Administrador.

- **Infraestructura Adicional:** Cloudflare se utilizará para la gestión de DNS, como CDN y para proveer una capa de seguridad (WAF) y certificados SSL/TLS.

#### 2.6.1 Justificación Tecnológica

- **Next.js (React):** Se elige por su alto rendimiento, excelente ecosistema de desarrollo y la facilidad para crear interfaces de usuario interactivas. Su integración con Vercel simplifica enormemente el despliegue y la escalabilidad.
- **Java (Spring Boot):** Se selecciona por su robustez, madurez y el fuerte enfoque en seguridad (Spring Security), siendo ideal para construir un backend transaccional y seguro que maneje diferentes roles de usuario.
- **PostgreSQL:** Motor de base de datos relacional potente y confiable, perfecto para manejar la integridad de los datos de usuarios, kits y progreso académico.
- **MongoDB:** Su flexibilidad es ideal para la ingesta de grandes volúmenes de datos de telemetría y logs del chatbot, sin la rigidez de un esquema fijo.
- **Firebase Authentication:** Abstrae la complejidad de la autenticación, ofreciendo una solución segura y escalable para el manejo de sesiones y roles.

---

### 2.7 Diseño de Módulos (Vistas de Usuario)

La plataforma se estructura en cuatro módulos principales, uno por cada perfil de usuario.

#### 2.7.1 Prototipos de Interfaz (Diseño UI de la Plataforma)

La interfaz de la plataforma se diseñó en Figma siguiendo principios de usabilidad, accesibilidad y diseño centrado en el usuario. Los prototipos desarrollados cubren las vistas clave del sistema para estudiantes, profesores y agentes municipales.

**Pantalla principal:** Vista de inicio con accesos directos a los tres perfiles (Estudiante, Profesor, Administrador) y contador de desafíos completados.

**Segunda sección:** Visualización de las funcionalidades destacadas: Desafíos Progresivos, Material Educativo, Seguimiento Docente, Datos Protegidos, Editor Visual, Feedback Inmediato, Certificados y Simulador.

**Panel Docente:** Muestra métricas agregadas (Estudiantes Totales: 90, Progreso Promedio: 65%, Desafíos Completados: 234, Activos Hoy: 79) y listado de cursos activos por colegio.

**Módulo de Estudiantes:** Tabla de IDs de kit registrados con columnas de Curso, Nivel, Puntos, Desafíos, Última Actividad y Estado — en cumplimiento de la Ley 21.719, sin datos personales de menores.

**Apartado de Manuales:** Repositorio con categorías (Manuales y Guías, Tutoriales) y recursos recientes (Manual OTTO Introducción, Tutorial Primeros Pasos con OTTO, Guía de Programación por Bloques, Solución de Problemas Comunes, Actividades Extra Nivel Avanzado).

#### 2.7.2 Vista Estudiante

El acceso se realiza de forma anónima mediante un ID de Kit único, en cumplimiento de la Ley 21.719 para no almacenar datos personales de menores. Esta vista se centrará en la gamificación y el aprendizaje interactivo. Contará con:

- **Módulo de Actividades:** Tutoriales paso a paso (ej. "Arma tu OTTO", "Haz que OTTO camine").
- **Módulo de Desafíos:** Retos de programación por bloques (ej. "Programa un baile", "Esquiva un obstáculo").
- **Registro de Progreso:** La plataforma guardará las actividades completadas asociadas al ID del Kit.

#### 2.7.3 Vista Profesor

Acceso mediante credenciales (gestionadas por Firebase). Esta vista es el centro de control pedagógico:

- **Módulo "Mis Cursos":** Permite al profesor visualizar el progreso agregado y anonimizado de sus estudiantes (por ID de Kit).
- **Módulo de Recursos Pedagógicos:** Un repositorio con guías, ideas de proyectos y material para vincular el robot con el currículo escolar.
- **Chatbot de Asistencia:** Una interfaz directa al LLM (OpenAI) para resolver dudas sobre el armado, programación o uso pedagógico del robot.

#### 2.7.4 Vista Agente Municipal

Acceso mediante credenciales. Es un dashboard de analítica enfocado en la medición de impacto:

- **Dashboard de Métricas Clave:** Visualización de datos agregados como: número de conexiones de estudiantes, frecuencia de uso, tasa de completitud de actividades y constancia.
- **Filtros de Datos:** Posibilidad de filtrar las métricas por establecimiento educacional, curso o rango de fechas.

#### 2.7.5 Vista Administrador (Innova UTEM)

El super-administrador del sistema, con control total sobre la plataforma:

- **Gestión de Usuarios:** CRUD (Crear, Leer, Actualizar, Borrar) para cuentas de Profesores y Agentes Municipales.
- **Gestión de Contenido:** CRUD para las Actividades y Recursos Pedagógicos.
- **Gestión de Kits:** Generación, asignación (a colegios/cursos) y seguimiento de los ID de Kits.
- **Módulo de Auditoría:** Registro de acciones críticas realizadas en la plataforma.

---

### 2.8 Diseño de la Experiencia (UX/UI)

El diseño de la interfaz se desarrollará en Figma, siguiendo principios de Diseño Centrado en el Usuario (DCU). Se priorizó una navegación intuitiva y accesible. La Vista Estudiante tendrá una estética lúdica, con colores vibrantes e iconografía clara, mientras que las vistas de gestión (Profesor, Municipal, Admin) serán limpias, funcionales y orientadas a la visualización de datos.

---

### 2.9 Modelo de Datos

#### 2.9.1 Diagrama Entidad-Relación (PostgreSQL)

La base de datos relacional se estructura en torno a las siguientes entidades principales:

- **Usuarios:** Almacena datos de Profesores, Agentes y Admins (ID, email, rol, hash password).
- **Colegios:** (ID, nombre, dirección).
- **Cursos:** (ID, nombre, colegio_id, profesor_id).
- **Kits:** (ID, id_kit_alfanumerico, curso_id, estado).
- **Actividades:** (ID, titulo, descripcion, tipo).
- **Progreso Estudiante:** (ID, kit_id, actividad_id, estado, timestamp).

#### 2.9.2 Esquema NoSQL (MongoDB)

Se utilizarán dos colecciones principales en MongoDB:

**Colección `telemetria_eventos`:**
```json
{
  "timestamp": "2025-10-26T10:30:01Z",
  "kit_id": "ABC12345",
  "evento": "actividad_completada",
  "detalles": {
    "actividad_id": "A05",
    "tiempo_seg": 350
  }
}
```

**Colección `chatbot_logs`:**
```json
{
  "timestamp": "2025-10-26T11:15:00Z",
  "profesor_id": "user_firebase_uid_xyz",
  "prompt": "¿Cómo calibro los servos del OTTO?",
  "respuesta_llm": "Para calibrar los servos, debes..."
}
```

---

## Bibliografía

- DIY, O. (2024). *Misión y filosofía open source de OTTO DIY* [Consultado el 12 de octubre de 2025]. OTTO DIY Robotics. https://es.ottodiy.com/mision

- Escuela de Diseño, UTEM. (2025). *Cobertura del programa Efecto N al evento "Mi Primer Robot"* [Consultado: 10 septiembre 2025]. https://diseno.utem.cl/2025/04/23/cobertura-del-programa-efecto-n-al-evento-mi-primer-robot/

- Municipalidad de Renca. (2024). *Niñas y niños de Renca programan robots en la Semana de la Tecnología* [Consultado: 10 septiembre 2025]. https://renca.cl/ninas-y-ninos-de-renca-programan-robots-en-la-semana-de-la-tecnologia/

- The Clinic. (2024). *"Mi Primer Robot": 250 estudiantes de Renca participan de la primera convención robótica y programación de la comuna* [Consultado: 10 septiembre 2025]. https://www.theclinic.cl/2024/09/04/mi-primer-robot-250-estudiantes-de-renca-participan-de-la-primera-convencion-robotica-y-programacion-de-la-comuna/

- Universidad Tecnológica Metropolitana (UTEM). (2024a). *Mi Primer Robot* [Consultado: 08 septiembre 2025]. https://vinculacion.utem.cl/mi-primer-robot/

- Universidad Tecnológica Metropolitana (UTEM). (2024b). *UTEM inicia "Mi primer robot" en Renca: un paso importante hacia el futuro tecnológico de niñas y niños* [Consultado: 08 septiembre 2025]. https://vinculacion-bkp.utem.cl/2024/09/03/utem-inicia-mi-primer-robot-en-renca-un-paso-importante-hacia-el-futuro-tecnologico-de-ninas-y-ninos/
