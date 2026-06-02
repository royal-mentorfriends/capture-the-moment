// capture.jsx — Universal Capture (+ flow): sheet → capture UI → AI processing
(function () {
  const Icon = window.Icon;
  const { captureOptions, img } = window.CTM;

  const nowTime = () => {
    const d = new Date();
    let h = d.getHours(), m = d.getMinutes();
    const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
    return `${h}:${String(m).padStart(2, '0')} ${ap}`;
  };
  const accentBg = (hue) => `linear-gradient(150deg, oklch(0.62 0.13 ${hue}), oklch(0.52 0.15 ${hue}))`;

  // ---------- Bottom sheet ----------
  function CaptureSheet({ onPick, onClose }) {
    return (
      <>
        <div className="ctm-scrim" onClick={onClose} />
        <div className="ctm-sheet">
          <div className="ctm-grab" />
          <div style={{ padding: '6px 22px 14px' }}>
            <h2 className="ctm-serif" style={{ fontSize: 23, fontWeight: 500 }}>Capture the moment</h2>
            <p className="ctm-meta" style={{ marginTop: 3 }}>Anything you add is summarized & tagged by AI.</p>
          </div>
          <div className="ctm-capgrid">
            {captureOptions.map(o => (
              <button key={o.id} className="ctm-capcell" onClick={() => onPick(o.id)}>
                <span className="ctm-capico" style={{ background: accentBg(o.hue) }}><Icon name={o.icon} size={24} /></span>
                <span>{o.label}</span>
              </button>
            ))}
          </div>
          <div style={{ padding: '14px 22px 2px' }}>
            <button className="ctm-btn sec" onClick={onClose} style={{ height: 48 }}>Maybe later</button>
          </div>
        </div>
      </>
    );
  }

  // ---------- AI processing ----------
  const STEPS = ['Reading your moment', 'Understanding the content', 'Writing a summary', 'Adding smart tags', 'Saving to your timeline'];
  function Processing({ onDone }) {
    const [step, setStep] = React.useState(0);
    React.useEffect(() => {
      if (step >= STEPS.length) { const t = setTimeout(onDone, 420); return () => clearTimeout(t); }
      const t = setTimeout(() => setStep(s => s + 1), step === 0 ? 520 : 600);
      return () => clearTimeout(t);
    }, [step]);
    return (
      <div className="ctm-push" style={{ zIndex: 80 }}>
        <div className="ctm-proc">
          <div className="ctm-proc-orb" />
          <div>
            <h2 className="ctm-serif" style={{ fontSize: 25, fontWeight: 500, marginBottom: 14 }}>Capturing…</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {STEPS.map((s, i) => (
                <div key={s} className="ctm-proc-step" style={{ opacity: i < step ? 1 : i === step ? 0.9 : 0.3, display: 'flex', alignItems: 'center', gap: 9, justifyContent: 'center' }}>
                  {i < step ? <span style={{ color: 'var(--accent)' }}><Icon name="check" size={16} /></span>
                    : <span style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid var(--ink-faint)', opacity: i === step ? 1 : 0.4 }} />}
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Capture flow per type ----------
  function CaptureFlow({ type, device, dark, onCancel, onComplete }) {
    const [phase, setPhase] = React.useState('capture'); // capture | preview | processing
    const [text, setText] = React.useState('');
    const [secs, setSecs] = React.useState(0);
    const newSeed = React.useRef('ctm-new-' + Math.floor(Math.random() * 9999)).current;
    const Keyboard = device === 'android' ? window.AndroidKeyboard : window.IOSKeyboard;

    // voice timer
    React.useEffect(() => {
      if (type !== 'voice' || phase !== 'capture') return;
      const t = setInterval(() => setSecs(s => s + 1), 1000);
      return () => clearInterval(t);
    }, [type, phase]);
    const mmss = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

    const build = () => {
      const base = { id: 'new-' + Date.now(), day: 'today', dayLabel: 'Today', time: nowTime(), fresh: true };
      if (type === 'note') return { ...base, type: 'note', icon: 'note', kind: 'Note', title: 'New note', noteText: text || 'A moment worth keeping.', summary: 'A short note you just wrote — AI kept the key idea and tagged it for later.', tags: ['Journal', 'Today'] };
      if (type === 'voice') return { ...base, type: 'audio', icon: 'mic', kind: 'Voice note', title: 'New voice note', duration: mmss === '0:00' ? '0:12' : mmss, summary: 'AI transcribed your recording and pulled out the main idea so it’s searchable later.', transcript: '“…just want to remember how today felt.”', tags: ['Voice', 'Idea'] };
      const media = { ...base, cover: newSeed, photos: [newSeed], ratio: 1.1, count: 1, place: 'Where you are', summary: 'AI looked at what you captured, wrote this summary, and sorted it into the right collection.', tags: ['New', 'Today'] };
      if (type === 'shot') return { ...media, type: 'screenshot', icon: 'shot', kind: 'Screenshot', title: 'New screenshot', ratio: 1.4 };
      if (type === 'file') return { ...base, type: 'file', icon: 'file', kind: 'Document', title: 'New document', fileName: 'document.pdf', fileMeta: 'Just added · 1 page', summary: 'AI read the document, summarized it, and made the text searchable.', tags: ['Doc', 'Today'] };
      return { ...media, type: 'photo', icon: 'camera', kind: type === 'camera' ? 'Photo' : 'Photos', title: type === 'camera' ? 'A new photo' : 'New photos' };
    };

    const go = () => setPhase('processing');

    if (phase === 'processing') return <Processing onDone={() => onComplete(build())} />;

    // ---- NOTE composer ----
    if (type === 'note') {
      return (
        <div className="ctm-push" style={{ background: 'var(--bg)' }}>
          <div className="ctm-safe-top" />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 18px 8px' }}>
            <button className="ctm-btn ghost" style={{ padding: 0 }} onClick={onCancel}>Cancel</button>
            <span className="ctm-eyebrow">New note</span>
            <button className="ctm-btn ghost" style={{ padding: 0, color: 'var(--accent)', fontWeight: 700, opacity: text ? 1 : 0.4 }} onClick={text ? go : undefined}>Save</button>
          </div>
          <div style={{ flex: 1, overflow: 'auto', padding: '8px 22px' }}>
            <div className="ctm-date" style={{ fontStyle: 'italic', marginBottom: 12 }}>Today, {nowTime()}</div>
            <textarea autoFocus value={text} onChange={e => setText(e.target.value)} placeholder="What happened? What do you want to remember?"
              style={{ width: '100%', minHeight: 200, border: 'none', outline: 'none', resize: 'none', background: 'transparent', color: 'var(--ink)', fontFamily: "'Newsreader', serif", fontSize: 20, lineHeight: 1.5 }} />
          </div>
          <Keyboard dark={dark} />
        </div>
      );
    }

    // ---- VOICE recorder ----
    if (type === 'voice') {
      return (
        <div className="ctm-push" style={{ background: 'var(--bg)' }}>
          <div className="ctm-floatbar" style={{ position: 'static', paddingTop: 'calc(var(--safe-top) - 6px)' }}>
            <button className="ctm-iconbtn ghost" onClick={onCancel}><Icon name="close" size={20} /></button>
            <span className="ctm-eyebrow">Recording</span>
            <span style={{ width: 42 }} />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, padding: '0 30px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
              <span className="ctm-rec-dot" />
              <span className="ctm-serif" style={{ fontSize: 40, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{mmss}</span>
            </div>
            <div className="ctm-livewave" style={{ width: '100%' }}>
              {Array.from({ length: 28 }).map((_, i) => (
                <span key={i} style={{ animationDelay: (i * 0.06) + 's', height: (16 + ((i * 37) % 46)) + 'px' }} />
              ))}
            </div>
            <p className="ctm-meta" style={{ textAlign: 'center', maxWidth: 240 }}>Speak freely — AI will transcribe and summarize when you stop.</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', padding: '0 0 calc(var(--safe-bottom) + 24px)' }}>
            <button className="press" onClick={go} style={{ width: 76, height: 76, borderRadius: '50%', background: 'var(--accent)', display: 'grid', placeItems: 'center', boxShadow: '0 8px 24px color-mix(in oklab,var(--accent) 45%, transparent)' }}>
              <span style={{ width: 26, height: 26, borderRadius: 7, background: 'var(--on-accent)' }} />
            </button>
          </div>
        </div>
      );
    }

    // ---- CAMERA / PHOTO / SHOT / FILE (viewfinder + preview) ----
    const isCam = type === 'camera';
    if (phase === 'capture' && (isCam || type === 'photo' || type === 'shot' || type === 'file')) {
      return (
        <div className="ctm-push" style={{ background: '#0c0a07' }}>
          <div style={{ position: 'absolute', inset: 0 }}>
            <img src={img(newSeed, 820, 1400)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: isCam ? 1 : 0.92 }} />
            <div style={{ position: 'absolute', inset: 0, background: isCam ? 'linear-gradient(180deg, rgba(0,0,0,0.4), rgba(0,0,0,0) 22%, rgba(0,0,0,0) 72%, rgba(0,0,0,0.55))' : 'rgba(0,0,0,0.25)' }} />
          </div>
          <div className="ctm-floatbar" style={{ position: 'static', paddingTop: 'calc(var(--safe-top) - 6px)' }}>
            <button className="ctm-glassbtn" onClick={onCancel}><Icon name="close" size={20} /></button>
            <span style={{ color: '#fff', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {isCam ? 'Camera' : type === 'shot' ? 'Pick screenshot' : type === 'file' ? 'Pick file' : 'Photos'}
            </span>
            <button className="ctm-glassbtn"><Icon name={isCam ? 'flash' : 'grid'} size={18} /></button>
          </div>
          <div style={{ flex: 1 }} />
          {isCam ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 30px calc(var(--safe-bottom) + 26px)' }}>
              <button className="ctm-glassbtn" style={{ width: 48, height: 48 }}><Icon name="image" size={20} /></button>
              <button className="press" onClick={() => setPhase('preview')} style={{ width: 78, height: 78, borderRadius: '50%', background: '#fff', boxShadow: '0 0 0 5px rgba(255,255,255,0.28)' }} />
              <button className="ctm-glassbtn" style={{ width: 48, height: 48 }}><Icon name="rotate" size={20} /></button>
            </div>
          ) : (
            <div style={{ padding: '0 18px calc(var(--safe-bottom) + 22px)' }}>
              <button className="ctm-btn press" onClick={() => setPhase('preview')}><Icon name="check" size={18} /> Use this {type === 'file' ? 'file' : type === 'shot' ? 'screenshot' : 'selection'}</button>
            </div>
          )}
        </div>
      );
    }

    // ---- PREVIEW ----
    return (
      <div className="ctm-push" style={{ background: 'var(--bg)' }}>
        <div className="ctm-floatbar" style={{ position: 'static', paddingTop: 'calc(var(--safe-top) - 6px)' }}>
          <button className="ctm-iconbtn ghost" onClick={() => setPhase('capture')}><Icon name="chevl" size={20} /></button>
          <span className="ctm-eyebrow">Preview</span>
          <span style={{ width: 42 }} />
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: '4px 18px' }}>
          <div className="ctm-photo" style={{ borderRadius: 22, aspectRatio: type === 'shot' ? '1/1.4' : '1/1.2', boxShadow: 'var(--shadow-lg)' }}>
            <img src={img(newSeed, 820, 1000)} alt="" />
          </div>
          <div className="ctm-aibox" style={{ margin: '18px 0 0' }}>
            <div className="ctm-aibox-head"><Icon name="spark" size={15} style={{ color: 'var(--accent)' }} /><span className="ctm-aibox-title">AI will add</span></div>
            <p style={{ fontSize: 14.5 }}>A summary, smart tags, and the right collection — automatically, the moment you save.</p>
          </div>
        </div>
        <div style={{ padding: '8px 18px calc(var(--safe-bottom) + 14px)', display: 'flex', gap: 12 }}>
          <button className="ctm-iconbtn press" onClick={() => setPhase('capture')} style={{ width: 52 }}><Icon name="rotate" size={20} /></button>
          <button className="ctm-btn press" onClick={go} style={{ flex: 1 }}><Icon name="check" size={18} /> Save moment</button>
        </div>
      </div>
    );
  }

  Object.assign(window, { CaptureSheet, CaptureFlow });
})();
