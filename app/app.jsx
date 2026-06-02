// app.jsx — root: navigation, tab bar, device frame, tweaks
(function () {
  const Icon = window.Icon;
  const { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor } = window;

  const TABS = [
    { id: 'home', label: 'Timeline', icon: 'home' },
    { id: 'collections', label: 'Collections', icon: 'layers' },
    { id: 'memories', label: 'Memories', icon: 'spark' },
    { id: 'profile', label: 'You', icon: 'user' },
  ];

  function TabBar({ tab, setTab, onCapture }) {
    const item = (t) => (
      <button key={t.id} className={'ctm-tab' + (tab === t.id ? ' on' : '')} onClick={() => setTab(t.id)}>
        <span className="ctm-tab-ico"><Icon name={t.icon} size={23} stroke={tab === t.id ? 2 : 1.7} /></span>
        {t.label}
      </button>
    );
    return (
      <nav className="ctm-tabbar">
        {item(TABS[0])}
        {item(TABS[1])}
        <button className="ctm-capture press" onClick={onCapture} aria-label="Capture"><Icon name="plus" size={28} stroke={2.2} /></button>
        {item(TABS[2])}
        {item(TABS[3])}
      </nav>
    );
  }

  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "theme": "light",
    "device": "ios",
    "accent": "#bf6440"
  }/*EDITMODE-END*/;

  function App() {
    const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
    const [route, setRoute] = React.useState('onboarding');
    const [tab, setTab] = React.useState('home');
    const [detail, setDetail] = React.useState(null);
    const [selectedCollection, setSelectedCollection] = React.useState(null);
    const [memoryReplay, setMemoryReplay] = React.useState(false);
    const [searchOpen, setSearchOpen] = React.useState(false);
    const [sheet, setSheet] = React.useState(false);
    const [flow, setFlow] = React.useState(null);
    const [favSet, setFavSet] = React.useState(() => new Set(['m1']));
    const [extras, setExtras] = React.useState([]);
    const [filter, setFilter] = React.useState('All');
    const [toast, setToast] = React.useState(null);

    const dark = t.theme === 'dark';
    const onFav = (id) => setFavSet(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
    const openDetail = (m) => setDetail(m);
    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2600); };
    const closeOverlays = () => {
      setDetail(null);
      setSelectedCollection(null);
      setMemoryReplay(false);
      setSearchOpen(false);
      setSheet(false);
      setFlow(null);
    };

    const onCaptured = (m) => {
      setFlow(null); setSheet(false);
      setExtras(e => [m, ...e]);
      setTab('home'); setRoute('app');
      showToast('Moment saved to your timeline');
    };

    // ----- screen content -----
    let screen;
    if (tab === 'home') screen = <window.HomeScreen extras={extras} favSet={favSet} onOpen={openDetail} onFav={onFav} onOpenMemory={() => setMemoryReplay(true)} filter={filter} setFilter={setFilter} onSearch={() => setSearchOpen(true)} />;
    else if (tab === 'collections') screen = <window.CollectionsScreen onSearch={() => setSearchOpen(true)} onOpenCollection={(c) => setSelectedCollection(c)} />;
    else if (tab === 'memories') screen = <window.MemoriesScreen onOpenMemory={() => setMemoryReplay(true)} onOpen={openDetail} />;
    else screen = <window.ProfileScreen theme={t.theme} onToggleTheme={() => setTweak('theme', dark ? 'light' : 'dark')} />;

    const inner = (
      <div className="ctm" data-theme={t.theme} style={{ '--accent': t.accent }}>
        {route === 'onboarding' && <window.Onboarding onDone={() => setRoute('app')} />}

        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {screen}
        </div>
        <TabBar tab={tab} setTab={setTab} onCapture={() => setSheet(true)} />

        {/* overlays */}
        {selectedCollection && <window.CollectionDetailScreen c={selectedCollection} favSet={favSet} onFav={onFav} onOpen={openDetail} onBack={() => setSelectedCollection(null)} />}
        {memoryReplay && <window.MemoryReplayScreen onBack={() => setMemoryReplay(false)} onOpen={openDetail} />}
        {detail && <window.DetailScreen m={detail} fav={favSet.has(detail.id)} onFav={onFav} onClose={() => setDetail(null)} />}
        {searchOpen && <window.SearchScreen onClose={() => setSearchOpen(false)} onOpen={(m) => { setSearchOpen(false); openDetail(m); }} favSet={favSet} onFav={onFav} />}
        {sheet && !flow && <window.CaptureSheet onPick={(type) => setFlow(type)} onClose={() => setSheet(false)} />}
        {flow && <window.CaptureFlow type={flow} device={t.device} dark={dark} onCancel={() => { setFlow(null); setSheet(false); }} onComplete={onCaptured} />}

        {/* toast */}
        {toast && (
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 'calc(var(--safe-bottom) + 86px)', zIndex: 95, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
            <div className="ctm-fade" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '11px 18px', borderRadius: 22, background: 'var(--ink)', color: 'var(--bg)', fontSize: 13.5, fontWeight: 600, boxShadow: 'var(--shadow-lg)' }}>
              <Icon name="check" size={16} style={{ color: 'var(--accent)' }} /> {toast}
            </div>
          </div>
        )}
      </div>
    );

    // ----- device frame + fit-to-viewport -----
    const dims = t.device === 'android' ? [412, 892] : [402, 874];
    const safe = t.device === 'android' ? { '--safe-top': '14px', '--safe-bottom': '14px' } : { '--safe-top': '56px', '--safe-bottom': '30px' };
    const Device = t.device === 'android' ? window.AndroidDevice : window.IOSDevice;
    const [scale, setScale] = React.useState(1);
    React.useEffect(() => {
      const calc = () => { const m = 24; setScale(Math.min((window.innerWidth - m) / dims[0], (window.innerHeight - m) / dims[1], 1)); };
      calc(); window.addEventListener('resize', calc); return () => window.removeEventListener('resize', calc);
    }, [t.device]);

    return (
      <div className="stage">
        <div style={{ width: dims[0] * scale, height: dims[1] * scale }}>
          <div style={{ width: dims[0], height: dims[1], transform: `scale(${scale})`, transformOrigin: 'top left', ...safe }}>
            <Device dark={dark}>{inner}</Device>
          </div>
        </div>
        <TweaksPanel>
          <TweakSection label="Theme" />
          <TweakRadio label="Mood" value={t.theme} options={[{ label: 'Daylight', value: 'light' }, { label: 'Evening', value: 'dark' }]} onChange={(v) => setTweak('theme', v)} />
          <TweakSection label="Device" />
          <TweakRadio label="Frame" value={t.device} options={[{ label: 'iPhone', value: 'ios' }, { label: 'Android', value: 'android' }]} onChange={(v) => setTweak('device', v)} />
          <TweakSection label="Accent" />
          <TweakColor label="Warm tone" value={t.accent} options={['#bf6440', '#c08a3e', '#a8634f', '#9c6a7c']} onChange={(v) => setTweak('accent', v)} />
        </TweaksPanel>
      </div>
    );
  }

  window.CTMApp = App;
})();
