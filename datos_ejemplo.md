# Fuente única de verdad del portfolio.
# Edita este archivo para actualizar tus datos personales, AI-licia, proyectos, stack o certificaciones.

site:
  title: "Alejandro Cintas | Ingeniería Informática, IA y Gestión Ágil"
  description: "Portfolio de Alejandro Cintas Jiménez: orquestación de agentes de IA en local (AI-licia), gestión ágil de proyectos y desarrollo en Python."
  lang: "es"
  base_url: "https://TU-USUARIO.github.io/proyecto_portfolio"

profile:
  name: "Alejandro Cintas Jiménez"
  headline: "Ingeniería Informática · Gestión Ágil e IA Aplicada"
  subheadline: "Construyo flujos de trabajo con agentes de IA en local y organizo proyectos técnicos aplicando Scrum y Kanban."
  bio: "Estoy terminando Ingeniería Informática en la Universidad de Jaén, tras pasar estancias académicas en Japón y Serbia. Me interesa el punto donde se cruzan la gestión de proyectos técnicos y la inteligencia artificial práctica: bajar requisitos a tareas claras, montar flujos reproducibles y usar agentes de IA manteniendo el control humano sobre lo que se ejecuta en local. Ahora mismo reparto mi tiempo entre el TFG y la evolución de AI-licia."
  location: "Jaén, España"
  availability: "Buscando prácticas en Project Management, metodologías ágiles o IA aplicada"
  email: "alexcintas02@gmail.com"
  cv_url: null
  og_image: null
  focus_areas:
    - "Gestión ágil de proyectos técnicos (Scrum, Kanban y priorización de backlog)"
    - "Orquestación de agentes de IA en local con supervisión humana (Human-in-the-loop)"
    - "Arquitectura híbrida de inferencia (modelos locales con Ollama + APIs)"
    - "Automatización de flujos de trabajo y experimentación reproducible en Python"
  ambitions:
    - "Evolucionar AI-licia hacia una herramienta open source fácil de instalar y compatible con distintos agentes de terminal."
    - "Obtener la certificación Professional Scrum Master (PSM I) y cursar el Máster en Ingeniería de Software e IA en Málaga."
    - "Incorporarme a un equipo técnico donde pueda crecer hacia roles de Project Management, coordinación de producto o ingeniería de IA."
    - "Combinar criterio de gestión con base técnica real en arquitectura, datos y despliegue."
  socials:
    github: "https://github.com/TU-USUARIO"
    linkedin: "https://www.linkedin.com/in/alejandro-cintas-jimenez-177977305"

projects:
  # ============================================================================
  # PROYECTO PRINCIPAL / ESCAPARATE (is_flagship: true)
  # ============================================================================
  - id: "ai-licia"
    title: "AI-licia — Asistente personal y orquestador de proyectos"
    tagline: "Bot autoalojado en Telegram para gestionar tableros Kanban, transcribir notas de voz, curar artículos y lanzar agentes en local."
    description: "Es el proyecto más completo que he construido por mi cuenta. Corre de forma continua en un MacBook Pro dedicado como servidor doméstico accesible por Tailscale y me sirve como centro de trabajo para coordinar el TFG, proyectos paralelos y seguimiento técnico desde el móvil o la terminal."
    problem: "Trabajar en varios proyectos a la vez me hacía perder contexto entre ideas grabadas en movilidad, tareas pendientes en distintos repositorios y la lectura semanal de novedades en IA y gestión."
    solution: "Un bot de Telegram en Python orquestado con LangGraph que decide cuándo tirar de modelos locales (Ollama / Gemma 4) y cuándo usar la API de Gemini. Genera tarjetas en tableros Kanvas, alimenta un RAG propio con enlaces web y despacha tareas acotadas a agentes de Antigravity en worktrees aislados."
    featured: true
    is_flagship: true
    category: "IA"
    tech_stack:
      - "Python"
      - "LangGraph"
      - "Ollama (Gemma 4)"
      - "Gemini API"
      - "Antigravity CLI"
      - "Kanvas"
      - "Docker / OrbStack"
      - "Tailscale & tmux"
      - "RAG Local"
    highlights:
      - "Desplegado en servidor propio con acceso remoto seguro vía Tailscale y sesiones persistentes en tmux."
      - "Transcripción de notas de voz desde Telegram convertidas automáticamente en tarjetas y tareas en Kanvas."
      - "Curación semanal automatizada de artículos sobre IA y gestión de proyectos, además de ingesta web en memoria local."
      - "Ejecución aislada de agentes de código por tarea usando git worktrees para revisar cada cambio antes de integrarlo."
    demos:
      - title: "De nota de voz en Telegram a tablero Kanvas"
        tag: "Gestión Ágil"
        media_type: "placeholder"
        # media_type: "video" # o "image"
        # src: "static/assets/ailicia-kanvas.mp4"
        caption: "Clip corto mostrando el envío de una nota de voz en Telegram, su transcripción y la creación automática de tarjetas en el tablero local."
      - title: "Despacho de agentes en worktrees aislados"
        tag: "Multi-Agente"
        media_type: "placeholder"
        caption: "Captura o vídeo del flujo de delegación controlada: AI-licia lanza un agente sobre una rama aislada y devuelve el resultado para revisión humana."
      - title: "Curación semanal y base de conocimiento local"
        tag: "RAG / Radar"
        media_type: "placeholder"
        caption: "Ejemplo del resumen semanal automatizado de artículos técnicos y consulta sobre documentación indexada en local."
    repo_url: "https://github.com/TU-USUARIO/ai-licia"
    demo_url: null
    date: "2026-12"
    order: 0

  # ============================================================================
  # OTROS PROYECTOS REALES
  # ============================================================================
  - id: "tfg-agentes-llm"
    title: "Evaluación de Arquitecturas de Agentes LLM (TFG)"
    tagline: "Entorno reproducible de experimentación con modelos de lenguaje desarrollado en el grupo de investigación SINAI (UJA)."
    description: "Trabajo de Fin de Grado centrado en construir y auditar un banco de pruebas automatizado para sistemas conversacionales basados en agentes LLM. Por confidencialidad académica durante la fase de investigación, los detalles del caso de uso permanecen privados."
    problem: "Evaluar flujos con distintos modelos de lenguaje de forma rigurosa exige aislar dependencias, fijar parámetros de ejecución y medir resultados sin depender de pruebas manuales."
    solution: "Entorno modular en Python gestionado con uv y pytest, orquestación multi-modelo a través de LiteLLM y planificación dividida en paquetes de trabajo (WP) sobre tableros Kanban."
    featured: true
    category: "TFG"
    tech_stack:
      - "Python"
      - "LiteLLM"
      - "Gemini API"
      - "uv"
      - "pytest"
      - "Kanvas"
      - "Git"
    highlights:
      - "Desarrollado en el grupo de investigación SINAI de la Universidad de Jaén."
      - "Pipeline reproducible para ejecutar evaluaciones comparativas entre modelos comerciales y de pesos abiertos."
      - "Gestión del proyecto por paquetes de trabajo con registro de incidencias y trazabilidad de experimentos."
    repo_url: null
    date: "2026-11"
    order: 1

  - id: "kittrack-scrum"
    title: "KitTrack — Gestión Ágil de Producto (Japón)"
    tagline: "Planificación y liderazgo Scrum de un sistema de gestión de equipamiento de laboratorio desarrollado íntegramente en inglés."
    description: "Proyecto final de Ingeniería de Software durante mi estancia en Ritsumeikan University (Osaka). Asumí el rol de Project Manager y Scrum Master para coordinar el diseño funcional y la hoja de ruta de una aplicación de reservas, control de estado e incidencias de material."
    problem: "Organizar el ciclo completo de un producto con un plazo cerrado de 12 semanas, repartiendo carga realista entre backend, interfaz, QA y Product Owner."
    solution: "Planificación en 6 sprints de dos semanas con historias de usuario priorizadas, estimación mediante secuencia de Fibonacci, seguimiento visual en Trello y definición de ceremonias Scrum."
    featured: true
    category: "Gestión Ágil"
    tech_stack:
      - "Scrum"
      - "Kanban"
      - "Trello"
      - "GitHub"
      - "Product Backlog"
      - "Estimación Fibonacci"
    highlights:
      - "Coordinación de un equipo de 5 perfiles técnicos y de negocio trabajando en inglés."
      - "Definición de la visión de producto, 8 historias de usuario priorizadas y desglose por horas de cada sprint."
      - "Estructuración de Daily Scrums y Sprint Reviews para recoger feedback temprano y ajustar el backlog."
    repo_url: null
    date: "2026-07"
    order: 2

  - id: "ia-y-algoritmia"
    title: "Modelado en PyTorch y Algoritmos Metaheurísticos"
    tagline: "Asistente de ajedrez basado en ResNet y comparativa empírica de algoritmos de optimización."
    description: "Colección de desarrollos propios y académicos enfocados en trabajar la base de aprendizaje automático y algoritmia clásica más allá del consumo de APIs."
    problem: "Entender de primera mano cómo escalan los pipelines de datos para redes neuronales y cómo se comportan las distintas metaheurísticas en problemas combinatorios."
    solution: "Entrenamiento de una arquitectura convolucional ResNet en PyTorch sobre partidas de ajedrez transformadas de PGN a Parquet, junto con implementaciones en Java y C++ de algoritmos Greedy, Búsqueda Local y Evolutivos."
    featured: false
    category: "IA"
    tech_stack:
      - "Python"
      - "PyTorch"
      - "Parquet"
      - "Java"
      - "C++"
      - "Algoritmos Evolutivos"
    highlights:
      - "Preprocesado masivo de datasets de partidas PGN a formato Parquet para entrenamiento eficiente en PyTorch."
      - "Implementación y análisis empírico de algoritmos Greedy, Local Search y evolutivos (OX2, MOC y selección por torneo)."
    repo_url: null
    date: "2026-11"
    order: 3

skills:
  - name: "Gestión Ágil y Producto"
    items:
      - "Scrum"
      - "Kanban"
      - "Gestión de Backlogs"
      - "Trello & Redmine"
      - "Kanvas"
      - "Documentación Técnica"
  - name: "IA y Orquestación de Agentes"
    items:
      - "LangGraph"
      - "Ollama (LLMs locales)"
      - "LiteLLM"
      - "RAG / Embeddings"
      - "PyTorch"
      - "Langfuse"
  - name: "Lenguajes y Datos"
    items:
      - "Python"
      - "C++"
      - "Java"
      - "SQL / SQLite"
      - "Pandas"
      - "Bash"
  - name: "Sistemas y Flujo de Desarrollo"
    items:
      - "Git & Git Worktrees"
      - "Docker / OrbStack"
      - "Linux / macOS (Zsh)"
      - "Tailscale & tmux"
      - "uv & pytest"
      - "Inglés (C1)"

education:
  - institution: "Universidad de Jaén (UJA)"
    degree: "Grado en Ingeniería Informática"
    specialty: "Ingeniería del Software e Inteligencia Artificial"
    start_year: 2022
    expected_graduation: 2027
    thesis_title: "Evaluación automatizada de arquitecturas de agentes LLM"
    thesis_summary: "Diseño de un entorno reproducible para experimentar y evaluar sistemas basados en modelos de lenguaje dentro del grupo de investigación SINAI."
    highlights:
      - "Estancia académica internacional en Ritsumeikan University (Osaka, Japón · Kansai Program, 2026)."
      - "Estancia Erasmus+ en University of Kragujevac (Serbia, 2025–2026)."
      - "Colaboración en investigación con el grupo SINAI (UJA) y competencia profesional en inglés (C1)."

certifications:
  - name: "Professional Scrum Master I (PSM I)"
    issuer: "Scrum.org"
    status: "En curso"
    date: "Previsto 2027"
    notes: "Preparación del examen oficial para acreditar conocimientos en Scrum y gestión ágil de equipos."
  - name: "Introducción a la Inteligencia Artificial"
    issuer: "DataHack"
    status: "Obtenido"
    date: "Completado"
    notes: "Fundamentos de aprendizaje automático, datos y casos de uso aplicados de IA."
  - name: "Introducción a Linux"
    issuer: "Mastermind"
    status: "Obtenido"
    date: "Completado"
    notes: "Administración básica de sistemas Unix/Linux, permisos, terminal y flujo en servidor."
  - name: "Introducción a la Ciberseguridad"
    issuer: "Mastermind"
    status: "Obtenido"
    date: "Completado"
    notes: "Principios de seguridad en redes, sistemas y buenas prácticas técnicas."
  - name: "Especialización en Sistemas Agénticos y Project Management IT"
    issuer: "Formación Objetivo"
    status: "Pendiente"
    date: "Objetivo 2027"
    notes: "Evaluación y observabilidad de LLMs junto con formación avanzada en gestión de proyectos."

# Sección opcional (RF-10): si está vacía no se renderiza en la web.
experience: []