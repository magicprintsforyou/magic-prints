import { NextResponse } from 'next/server';

// Store: 1600 Industrial Ct, Arlington, TX 76011
const STORE = { lat: 32.7582817, lon: -97.1119045 };

// Delivery fee by drive time from the store (set by the owner 2026-12-09):
// up to 10 min $10, 10-20 min $20, 20-40 min $40, 40-60 min $55.
// Over 60 min returns null: delivery is quoted separately.
function feeForMinutes(minutes: number): number | null {
  if (minutes <= 10) return 10;
  if (minutes <= 20) return 20;
  if (minutes <= 40) return 40;
  if (minutes <= 60) return 55;
  return null;
}

export async function POST(req: Request) {
  try {
    const { address } = await req.json();
    if (!address || typeof address !== 'string' || address.trim().length < 8) {
      return NextResponse.json({ error: 'Address required' }, { status: 400 });
    }

    const q = encodeURIComponent(address.trim());
    const geoRes = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=us&q=${q}`,
      { headers: { 'User-Agent': 'MagicPrintsWebsite/1.0 (info@magicprintsforyou.com)' } }
    );
    if (!geoRes.ok) throw new Error('Geocoding failed');
    const geo = await geoRes.json();
    if (!Array.isArray(geo) || geo.length === 0) {
      return NextResponse.json({ error: 'Address not found' }, { status: 404 });
    }
    const lat = parseFloat(geo[0].lat);
    const lon = parseFloat(geo[0].lon);

    const routeRes = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${STORE.lon},${STORE.lat};${lon},${lat}?overview=false`
    );
    if (!routeRes.ok) throw new Error('Routing failed');
    const route = await routeRes.json();
    const durationSec = route?.routes?.[0]?.duration;
    if (typeof durationSec !== 'number') throw new Error('No route found');

    const minutes = Math.round(durationSec / 60);
    const fee = feeForMinutes(minutes);
    return NextResponse.json({ minutes, fee, overRange: fee === null });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Delivery quote failed' },
      { status: 500 }
    );
  }
}