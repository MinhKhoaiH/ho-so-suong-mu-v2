/**
 * Bộ icon SVG đồng nhất nét vẽ (stroke-width 1.75) cho Hồ Sơ Phố Sương Mù v2.
 * Tuyệt đối không dùng emoji làm icon hệ thống.
 */
const ICON_PATHS: Record<string, string> = {
  eclipse:
    '<circle cx="12" cy="12" r="9.5" stroke-dasharray="2.2 2.2" opacity="0.65"/><path d="M3.5 12C6 7.8 8.8 6.3 12 6.3S18 7.8 20.5 12C18 16.2 15.2 17.7 12 17.7S6 16.2 3.5 12Z"/><circle cx="12" cy="12" r="2.7" fill="currentColor" stroke="none"/>',
  dossier:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
  search:
    '<circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.3-4.3"/>',
  compass:
    '<circle cx="12" cy="12" r="9.5"/><polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2"/>',
  eye:
    '<path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  shield:
    '<path d="M12 2.5 4.5 5.5v6c0 5 3.3 8.7 7.5 10 4.2-1.3 7.5-5 7.5-10v-6L12 2.5Z"/><path d="m9 12 2 2 4-4"/>',
  fracture:
    '<polygon points="13 2 4 13.5 11.5 13.5 10.5 22 20 10.5 12.5 10.5 13 2"/>',
  mask:
    '<path d="M4 7.5C4 5.6 7.6 4 12 4s8 1.6 8 3.5V12c0 4.5-3.6 8-8 8s-8-3.5-8-8V7.5Z"/><path d="M8.5 10.5h2"/><path d="M13.5 10.5h2"/><path d="M9.5 15c1.5-1 3.5-1 5 0"/>',
  mind:
    '<path d="M9.5 3.5a4.5 4.5 0 0 0-4 6.5A4 4 0 0 0 6 17.5 3.5 3.5 0 0 0 12 19a3.5 3.5 0 0 0 6-1.5 4 4 0 0 0 .5-7.5 4.5 4.5 0 0 0-4-6.5"/><path d="M12 4v15"/>',
  flame:
    '<path d="M12 2.5c2 3.2 5.5 5.6 5.5 10.2a5.5 5.5 0 1 1-11 0c0-2.6 1.5-4.8 2.8-6.4.4 1.6 1.3 2.5 2.2 2.8-.2-2.6.2-4.7.5-6.6Z"/>',
  key:
    '<circle cx="7.5" cy="14.5" r="4"/><path d="m10.5 11.5 9-9"/><path d="m16 6 2.5 2.5"/><path d="m13.5 8.5 2 2"/>',
  seal:
    '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="4.5"/><path d="m9.8 12 1.5 1.5 3-3"/>',
  star:
    '<polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5"/>',
  feather:
    '<path d="M20 4c-5.5.3-10.4 3.5-13.2 8.2L4 20l7.8-2.8C16.5 14.4 19.7 9.5 20 4Z"/><path d="m9 15 6-6"/>',
  clock:
    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  crown:
    '<path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4L3 18Z"/><path d="M4 21h16"/>',
  chat:
    '<path d="M21 14a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8Z"/>',
  lock:
    '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  mapPin:
    '<path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  users:
    '<path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 20v-2a4 4 0 0 0-3-3.8"/><path d="M15.5 3.6a3.5 3.5 0 0 1 0 6.8"/>',
  book:
    '<path d="M4 19.5V5a2.5 2.5 0 0 1 2.5-2.5H20v19H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  link:
    '<path d="M10 13a5 5 0 0 0 7.1 0l2.1-2.1a5 5 0 0 0-7.1-7.1L10.8 5"/><path d="M14 11a5 5 0 0 0-7.1 0l-2.1 2.1a5 5 0 1 0 7.1 7.1L13.2 19"/>',
  timeline:
    '<path d="M6 4v16"/><circle cx="6" cy="6" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><path d="M11 6h9"/><path d="M11 12h7"/><path d="M11 18h9"/>',
  note:
    '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"/>',
  lamp:
    '<path d="M9 18h6"/><path d="M10 21.5h4"/><path d="M12 2.5a6.8 6.8 0 0 0-4 12.3V17h8v-2.2a6.8 6.8 0 0 0-4-12.3Z"/>',
  sun:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2"/><path d="M12 19.5v2"/><path d="m4.9 4.9 1.5 1.5"/><path d="m17.6 17.6 1.5 1.5"/><path d="M2.5 12h2"/><path d="M19.5 12h2"/><path d="m4.9 19.1 1.5-1.5"/><path d="m17.6 6.4 1.5-1.5"/>',
  moon:
    '<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5 6.8 6.8 0 0 0 20.5 14.5Z"/>',
  volumeOn:
    '<polygon points="11 5 6 9 2.5 9 2.5 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/>',
  volumeOff:
    '<polygon points="11 5 6 9 2.5 9 2.5 15 6 15 11 19 11 5"/><path d="m16 9 5 6"/><path d="m21 9-5 6"/>',
  rain:
    '<path d="M5 14a4 4 0 0 1 .7-7.9A5.5 5.5 0 0 1 16.5 7 3.5 3.5 0 0 1 19 14H5Z"/><path d="m8 17-1 3"/><path d="m12.5 17-1 3"/><path d="m17 17-1 3"/>',
  trophy:
    '<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2.5A3.5 3.5 0 0 0 7.5 12"/><path d="M17 6h3v2.5A3.5 3.5 0 0 1 16.5 12"/><path d="M12 14v5"/><path d="M8 21h8"/>',
  arrowLeft:
    '<path d="m15 18-6-6 6-6"/><path d="M9 12h11"/>',
  sliders:
    '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>',
  download:
    '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>',
  upload:
    '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M4 20h16"/>',
  trash:
    '<path d="M4 6h16"/><path d="M9 6V4h6v2"/><path d="M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"/>',
  refresh:
    '<path d="M20 11a8 8 0 1 0 2 5.3"/><path d="M20 4v7h-7"/>',
  check:
    '<path d="m5 12 4.5 4.5L19 7"/>',
  alert:
    '<path d="M12 3 2.5 19.5h19L12 3Z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="17" r="0.8" fill="currentColor" stroke="none"/>',
  sparkles:
    '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  close:
    '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
};

export function iconSvg(name: string, className = 'icon'): string {
  const path = ICON_PATHS[name] ?? ICON_PATHS.dossier;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}
