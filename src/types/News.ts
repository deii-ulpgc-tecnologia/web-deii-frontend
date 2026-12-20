export interface News {
    id: string;
    title: string;
    image: string;
    content: string;
    publishedAt: Date;
    tags?: string[];
}

export interface EventItem {
    id: string;
    title: string;
    externalUrl?: string;
    image: string;
    content: string;
    startDate: Date;
    endDate?: Date; // Si se omite, es un evento de un día predeterminado
    color?: string; // Color hexadecimal para el calendario (ej. "#0056b3")
    tags?: string[];
    location?: string;
}
