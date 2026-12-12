import type { EventItem } from "@/types/News";

export const EVENTS: EventItem[] = [
    {
        id: "event-001",
        title: "Foro de Representantes de Grupo",
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
        content:
            "Primera reunión de coordinación del curso con los delegados y subdelegados de todos los cursos para recoger incidencias docentes.",
        startDate: new Date("2026-12-04T00:00:00"),
        color: "#2b8a3e", // Verde bosque
        location: "Sala de Juntas",
        tags: ["estudiantado", "normativa"],
    },
    {
        id: "event-002",
        title: "Charla sobre Normativa de Evaluación",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
        content:
            "Sesión explicativa sobre derechos en convocatorias, revisión de exámenes y evaluación continua.",
        startDate: new Date("2026-12-10T11:00:00"),
        endDate: new Date("2026-12-10T13:00:00"),
        color: "#7048e8", // Morado
        location: "Aula Magna",
        tags: ["normativa", "estudiantado"],
    },
    {
        id: "event-003",
        title: "Semana Cultural y Torneo Intercentros",
        externalUrl: "https://ejemplo.com/semana-cultural",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
        content:
            "Tres días consecutivos de talleres creativos, competiciones deportivas, debates y conciertos organizados junto a las asociaciones estudiantiles del campus.",
        startDate: new Date("2026-12-14T09:00:00"),
        endDate: new Date("2026-12-16T19:30:00"),
        color: "#e8590c", // Naranja
        location: "Explanada Central y Polideportivo",
        tags: ["cultura", "estudiantado"],
    },
    {
        id: "event-004",
        title: "Día de Puertas Abiertas de la Delegación",
        image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80",
        content:
            "Jornada informativa durante todo el día en nuestra sede para conocer las comisiones de trabajo y canales de participación estudiantil.",
        startDate: new Date("2026-12-16T00:00:00"),
        color: "#0056b3", // Azul institucional
        location: "Sede de la Delegación de Estudiantes",
        tags: ["estudiantado", "cultura"],
    },
    {
        id: "event-005",
        title: "Jornadas de Bienvenida y Orientación",
        externalUrl: "https://ejemplo.com/inscripcion-jornadas",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
        content:
            "Encuentro matinal sobre movilidad internacional y resolución de dudas con representantes de cada titulación.",
        startDate: new Date("2026-12-18T10:00:00"),
        endDate: new Date("2026-12-18T14:00:00"),
        color: "#fab005", // Amarillo ámbar (comprueba contraste con texto oscuro)
        location: "Salón de Actos, Edificio Central",
        tags: ["estudiantado", "normativa"],
    },
    {
        id: "event-006",
        title: "Asamblea General Ordinaria",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
        content:
            "Convocatoria abierta a todo el estudiantado para debatir y aprobar el plan de actuación y las propuestas de mejora de infraestructuras.",
        startDate: new Date("2026-12-21T00:00:00"),
        color: "#c92a2a", // Rojo carmesí
        location: "Salón de Grados",
        tags: ["normativa", "infraestructura"],
    },
    {
        id: "event-007",
        title: "Taller de Accesibilidad y Espacios Inclusivos",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
        content:
            "Sesiones participativas para auditar recorridos del campus y recoger propuestas de mejora en señalética y puestos adaptados.",
        startDate: new Date("2026-12-28T16:00:00"),
        endDate: new Date("2026-12-30T19:00:00"),
        color: "#0ca678", // Verde turquesa
        location: "Sala Polivalente, Módulo B",
        tags: ["accesibilidad", "infraestructura"],
    },
];
