export const DEFAULT_VEHICLE_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stop-color="#18181b"/>
      <stop offset="1" stop-color="#09090b"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="900" fill="url(#bg)"/>
  <rect x="120" y="120" width="960" height="660" rx="18" fill="#111113" stroke="#3f3f46" stroke-width="4"/>
  <path d="M320 520h560l-62-130c-16-34-50-56-88-56H470c-38 0-72 22-88 56l-62 130Z" fill="#27272a" stroke="#71717a" stroke-width="8"/>
  <circle cx="430" cy="560" r="64" fill="#18181b" stroke="#d8b46a" stroke-width="12"/>
  <circle cx="770" cy="560" r="64" fill="#18181b" stroke="#d8b46a" stroke-width="12"/>
  <path d="M470 390h260c26 0 50 15 62 38l28 58H380l28-58c12-23 36-38 62-38Z" fill="#3f3f46"/>
  <text x="600" y="700" text-anchor="middle" font-family="Arial, sans-serif" font-size="44" font-weight="700" fill="#f4f4f5">SEM IMAGEM</text>
  <text x="600" y="752" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#a1a1aa">Foto do veiculo nao cadastrada</text>
</svg>`);

export function vehicleImages(images?: string[]) {
  const valid = images?.filter((image) => image && image.trim()) ?? [];
  return valid.length > 0 ? valid : [DEFAULT_VEHICLE_IMAGE];
}

