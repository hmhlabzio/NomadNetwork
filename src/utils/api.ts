// src/utils/api.ts
export interface City {
  id: string;
  title: string;
  country?: string;
  image?: {
    url: string;
  };
  // add other fields from your CMS schema here
}

const CMS_BASE_URL = "https://nomadsupabase.vercel.app/api";

export async function fetchPlaces(): Promise<City[]> {
  const res = await fetch(`${CMS_BASE_URL}/places?limit=100`);
  if (!res.ok) {
    throw new Error(`Failed to fetch places: ${res.statusText}`);
  }
  const data = await res.json();
  return data.docs; // Payload CMS returns { docs: [...] }
}

export async function fetchPlaceById(id: string): Promise<City | null> {
  const res = await fetch(`${CMS_BASE_URL}/places/${id}`);
  if (!res.ok) {
    console.error("Failed to fetch place:", res.statusText);
    return null;
  }
  return await res.json();
}
