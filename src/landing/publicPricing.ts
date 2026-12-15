import { useQuery } from '@tanstack/react-query';

/** Pack tel que l'expose la fonction publique `public-pricing` (packs actifs seulement). */
export type PublicPack = {
  id: string;
  name: string;
  credits: number;
  price: number;
  currency: string;
};

async function fetchPublicPacks(): Promise<PublicPack[]> {
  // Requête simple, sans en-tête particulier : pas de connexion ni de clé nécessaire.
  const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/public-pricing`);
  if (!res.ok) throw new Error(`tarifs indisponibles (${res.status})`);
  const data = (await res.json()) as { packs?: PublicPack[] };
  return data.packs ?? [];
}

/** Packs actifs et leurs prix, tels qu'ils sont réglés au centre de contrôle. */
export function usePublicPacks() {
  return useQuery({
    queryKey: ['public-pricing'],
    queryFn: fetchPublicPacks,
    staleTime: 60_000,
  });
}
