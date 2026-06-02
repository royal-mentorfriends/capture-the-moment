// icons.jsx — clean line icon set for Capture The Moment
// Single <Icon name= size= stroke=> component. Stroke style, 24 grid.
(function () {
  const P = {
    home:    '<path d="M3 10.5 12 4l9 6.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5.5h5V20"/>',
    layers:  '<path d="M12 3.5 21 8l-9 4.5L3 8l9-4.5Z"/><path d="m3.5 12.5 8.5 4 8.5-4"/><path d="m3.5 16.5 8.5 4 8.5-4"/>',
    spark:   '<path d="M12 3c.5 4.5 2.5 6.5 7 7-4.5.5-6.5 2.5-7 7-.5-4.5-2.5-6.5-7-7 4.5-.5 6.5-2.5 7-7Z"/><path d="M18.5 4.2c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z"/>',
    user:    '<circle cx="12" cy="8.5" r="3.6"/><path d="M5.5 19.5c.7-3.4 3.2-5.2 6.5-5.2s5.8 1.8 6.5 5.2"/>',
    search:  '<circle cx="11" cy="11" r="6.4"/><path d="m20 20-3.6-3.6"/>',
    plus:    '<path d="M12 5v14M5 12h14"/>',
    close:   '<path d="M6 6l12 12M18 6 6 18"/>',
    camera:  '<path d="M4 8.5h3l1.4-2h7.2L18 8.5h2A1.5 1.5 0 0 1 21.5 10v8A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18v-8A1.5 1.5 0 0 1 4 8.5Z"/><circle cx="12" cy="13.5" r="3.4"/>',
    image:   '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4.5 17 4.5-4.2 3.5 3 3-2.6 4 3.8"/>',
    mic:     '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/>',
    note:    '<path d="M5 4.5h9l5 5V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19V6A1.5 1.5 0 0 1 5.5 4.5Z"/><path d="M14 4.5V10h5"/><path d="M8 13h7M8 16.5h5"/>',
    shot:    '<rect x="6" y="2.8" width="12" height="18.4" rx="2.6"/><path d="M10 5.5h4"/>',
    file:    '<path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z"/><path d="M14 3.5V8h4"/>',
    heart:   '<path d="M12 20s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7-2.8C19 10.7 12 20 12 20Z"/>',
    share:   '<circle cx="17" cy="6" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="m8.7 10.8 6-3.3M8.7 13.2l6 3.3"/>',
    dots:    '<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',
    pin:     '<path d="M12 21c4-4 6.5-7 6.5-10.5A6.5 6.5 0 0 0 5.5 10.5C5.5 14 8 17 12 21Z"/><circle cx="12" cy="10.3" r="2.3"/>',
    clock:   '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
    play:    '<path d="M8 5.5v13l11-6.5z"/>',
    pause:   '<path d="M9 5v14M15 5v14"/>',
    cal:     '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    bell:    '<path d="M6 9.5a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4s2-1.5 2-6.5Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    lock:    '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    cloud:   '<path d="M7 18.5a4 4 0 0 1-.5-7.97A5 5 0 0 1 16 9.5a3.8 3.8 0 0 1 1 7.5"/><path d="M7 18.5h9.5"/><path d="M12 16v-5m0 0-2 2m2-2 2 2"/>',
    link:    '<path d="M10 13.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5L11 7.5"/><path d="M14 10.5a3.5 3.5 0 0 0-5 0L6.5 13a3.5 3.5 0 0 0 5 5l1.5-1.5"/>',
    palette: '<path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.4 0 2-1 2-2 0-1.3-1-1.5-1-2.7 0-.9.7-1.6 1.7-1.6H17a4 4 0 0 0 4-4C21 6.4 17 3.5 12 3.5Z"/><circle cx="8" cy="10" r="1.1"/><circle cx="12" cy="8" r="1.1"/><circle cx="16" cy="10" r="1.1"/>',
    check:   '<path d="m5 12.5 4.5 4.5L19 7"/>',
    arrow:   '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    chevr:   '<path d="m9 6 6 6-6 6"/>',
    chevl:   '<path d="m15 6-6 6 6 6"/>',
    chevd:   '<path d="m6 9 6 6 6-6"/>',
    grid:    '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    sliders: '<path d="M4 8h10M18 8h2M4 16h2M10 16h10"/><circle cx="16" cy="8" r="2.2"/><circle cx="8" cy="16" r="2.2"/>',
    sun:     '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.5M12 18.5V21M4.5 4.5l1.8 1.8M17.7 17.7l1.8 1.8M3 12h2.5M18.5 12H21M4.5 19.5l1.8-1.8M17.7 6.3l1.8-1.8"/>',
    moon:    '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
    waveform:'<path d="M3 12h2M7 8v8M11 4v16M15 8v8M19 10v4M21 12h0"/>',
    sparkpen:'<path d="M4 20l9-9 3 3-9 9H4z"/><path d="M14 7l3 3"/><path d="M18 3c.2 1.4.8 2 2.2 2.2C18.8 5.4 18.2 6 18 7.4 17.8 6 17.2 5.4 15.8 5.2 17.2 5 17.8 4.4 18 3Z"/>',
    people:  '<circle cx="9" cy="9" r="3"/><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6S14 16 14.5 19"/><path d="M16 6.2A3 3 0 0 1 16 12M17.5 14.6c2.2.3 3.7 1.8 4 4"/>',
    map:     '<path d="m9 4 6 2 5.5-2v14L15 20l-6-2-5.5 2V6Z"/><path d="M9 4v14M15 6v14"/>',
    download:'<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M5 19h14"/>',
    eye:     '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
    flash:   '<path d="M13 3 5 13h6l-1 8 8-10h-6l1-8Z"/>',
    rotate:  '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8M20 4v4h-4"/>',
  };
  function Icon({ name, size = 22, stroke = 1.7, fill = 'none', style }) {
    return React.createElement('svg', {
      width: size, height: size, viewBox: '0 0 24 24', fill,
      stroke: 'currentColor', strokeWidth: stroke,
      strokeLinecap: 'round', strokeLinejoin: 'round',
      style, dangerouslySetInnerHTML: { __html: P[name] || '' },
    });
  }
  window.Icon = Icon;
})();
