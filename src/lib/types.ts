export interface Property {
  id: string; // uuid
  created_at?: string; // timestamp
  title: string;
  city: string;
  price: number; // Prix réel en euros
  surface_sqm: number; // Surface en mètres carrés
  rooms: number; // Nombre de pièces
  dpe: string; // Lettre de A à G
  image_urls: string[]; // Liste des URLs des photos
}
