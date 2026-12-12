import type { MascotVariant } from "@/types/Mascot";

export const MAIN_MASCOT = {
    image: "/images/Deiivid.svg",
    alt: "Deiivid, mascota oficial de la Delegación de Estudiantes de la Escuela de Ingeniería Informática",
};

export const MASCOT_VARIANTS: MascotVariant[] = [
    {
        id: "asadero",
        name: "Deiivid Asadero",
        description: "Estuvo todo el día en las parrillas.",
        image: "/images/Deiivid.svg",
        alt: "Deiivid Asadero",
    },
    //Repetir por cada deiivid que haya
    {
        id: "jjff",
        name: "Deiivid JJFF",
        description:
            "Forma parte de la junta para controlar que todo va correcto.",
        image: "/images/Traje.svg",
        alt: "Deiivid JJFF",
    },
    {
        id: "estudios",
        name: "Deiivid Estudios",
        description: "Colabora en la realización de clases particulares.",
        image: "/images/Estudios.svg",
        alt: "Deiivid Estudios",
    },
    {
        id: "gamefest",
        name: "Deiivid GameFest",
        description: "Es el que más participa en las actividades.",
        image: "/images/Base.svg",
        alt: "Deiivid GameFest",
    },
    {
        id: "infraestructuras",
        name: "Deiivid Infraestructuras",
        description: "Se encarga de que la web funcione de forma correcta.",
        image: "/images/Camisa_bueno.svg",
        alt: "Deiivid Infraestructuras",
    },
    {
        id: "navidad",
        name: "Deiivid Navideño",
        description:
            "Ayuda en los eventos navideños, recordando el espíritu navideño.",
        image: "/images/Deiivid.svg",
        alt: "Deiivid Navideño",
    },
    {
        id: "jjff",
        name: "Deiivid JJFF",
        description: "Estuvo todo el día en las parrillas.",
        image: "/images/Deiivid.svg",
        alt: "Deiivid JJFF",
    },
];
