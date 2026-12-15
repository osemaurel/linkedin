import { corsHeaders } from 'npm:@supabase/supabase-js@2.118.0/cors';
import { loadPacks } from '../_shared/pricing.ts';

/**
 * Tarifs publics, pour la page d'accueil : seulement les packs actifs, sans connexion.
 * Lus en base à chaque appel, donc un prix changé au centre de contrôle s'affiche tout de
 * suite (le cache du navigateur et du réseau est limité à une minute).
 */
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  const headers = { ...corsHeaders, 'Content-Type': 'application/json' };
  if (req.method !== 'GET' && req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'method_not_allowed' }), { status: 405, headers });
  }
  try {
    const packs = await loadPacks();
    return new Response(
      JSON.stringify({
        packs: packs.map(({ id, name, credits, price, currency }) => ({
          id,
          name,
          credits,
          price,
          currency,
        })),
      }),
      { headers: { ...headers, 'Cache-Control': 'public, max-age=60' } },
    );
  } catch (err) {
    console.error('tarifs publics', err);
    return new Response(JSON.stringify({ error: 'internal' }), { status: 500, headers });
  }
});
