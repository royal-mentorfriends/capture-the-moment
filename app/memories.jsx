// memories.jsx — "On this day" & AI recaps
(function () {
  const Icon = window.Icon;
  const { onThisDay, memoryRecaps, rediscover, img, moments } = window.CTM;

  function MemoriesScreen({ onOpenMemory, onOpen }) {
    return (
      <div className="ctm-scroll">
        <div className="ctm-safe-top" />
        <div className="ctm-head">
          <div className="ctm-greet">Resurfaced by AI</div>
          <h1 className="ctm-hero">Memories</h1>
        </div>

        {/* Hero — on this day */}
        <div style={{ padding: '6px 18px 6px' }}>
          <div className="press" onClick={onOpenMemory} style={{ borderRadius: 24, overflow: 'hidden', position: 'relative', boxShadow: 'var(--shadow-lg)' }}>
            <div className="ctm-photo" style={{ aspectRatio: '1 / 1.18' }}>
              <img src={img(onThisDay.cover, 820, 970)} alt="" />
            </div>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,14,8,0.28) 0%, rgba(20,14,8,0) 32%, rgba(20,14,8,0.55) 70%, rgba(20,14,8,0.86) 100%)' }} />
            <div style={{ position: 'absolute', top: 16, left: 16, color: '#fff', display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <span className="ctm-typebadge" style={{ position: 'static', background: 'rgba(28,22,16,0.4)' }}><Icon name="cal" size={13} /> {onThisDay.years}</span>
            </div>
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 22, color: '#fff' }}>
              <h2 className="ctm-serif" style={{ fontSize: 30, fontWeight: 500, lineHeight: 1.05, marginBottom: 9 }}>{onThisDay.title}</h2>
              <p style={{ fontSize: 14.5, lineHeight: 1.5, opacity: 0.92, maxWidth: 320 }}>{onThisDay.summary}</p>
              <button className="ctm-btn" style={{ width: 'auto', marginTop: 16, height: 46, background: 'rgba(255,255,255,0.16)', color: '#fff', backdropFilter: 'blur(10px)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.25)' }}>
                <Icon name="play" size={16} fill="#fff" stroke={0} /> Play memory
              </button>
            </div>
          </div>
        </div>

        {/* Recaps */}
        <div style={{ padding: '26px 22px 12px' }}><span className="ctm-eyebrow">Made for you</span></div>
        <div style={{ display: 'flex', gap: 14, overflowX: 'auto', padding: '0 18px 8px' }}>
          {memoryRecaps.map(r => (
            <div key={r.id} className="press" onClick={onOpenMemory} style={{ flex: '0 0 230px', borderRadius: 20, overflow: 'hidden', position: 'relative', boxShadow: 'var(--shadow)' }}>
              <div className="ctm-photo" style={{ aspectRatio: '1 / 1.25' }}><img src={img(r.cover, 480, 600)} alt="" /></div>
              <div className="ctm-colcard-scrim" />
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 16, color: '#fff' }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', opacity: 0.85, marginBottom: 5 }}>{r.kicker}</div>
                <div className="ctm-serif" style={{ fontSize: 20, fontWeight: 500, lineHeight: 1.1 }}>{r.title}</div>
                <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{r.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Rediscover */}
        <div style={{ padding: '24px 22px 4px' }}><span className="ctm-eyebrow">Rediscover</span></div>
        <div className="ctm-list">
          {rediscover.map((d, i) => (
            <div key={d.id} className="ctm-row press" onClick={onOpenMemory}>
              <div className="ctm-photo" style={{ width: 52, height: 52, borderRadius: 13, flex: 'none' }}>
                <img src={img(d.cover, 120, 120)} alt="" />
              </div>
              <div className="ctm-row-main">
                <div className="ctm-row-title ctm-serif" style={{ fontSize: 16.5 }}>{d.title}</div>
                <div className="ctm-row-sub">{d.meta}</div>
              </div>
              <Icon name="chevr" size={18} style={{ color: 'var(--ink-faint)' }} />
            </div>
          ))}
        </div>

        <div style={{ padding: '22px 22px 4px' }}><span className="ctm-eyebrow">People</span></div>
        <div style={{ display: 'flex', gap: 16, overflowX: 'auto', padding: '0 22px 8px' }}>
          {['ctm-p-mara', 'ctm-p-june', 'ctm-p-dad', 'ctm-p-gran', 'ctm-avatar'].map((p, i) => (
            <div key={p} style={{ textAlign: 'center', flex: 'none' }}>
              <div className="ctm-photo" style={{ width: 64, height: 64, borderRadius: '50%', boxShadow: 'var(--shadow)' }}>
                <img src={img(p, 140, 140)} alt="" />
              </div>
              <div className="ctm-meta" style={{ marginTop: 7 }}>{['Mara', 'June', 'Dad', 'Grandma', 'You'][i]}</div>
            </div>
          ))}
        </div>

        <div className="ctm-safe-bot" />
      </div>
    );
  }

  function MemoryReplayScreen({ onBack, onOpen }) {
    const highlights = moments.filter(m => m.day === 'today').slice(0, 4);
    return (
      <div className="ctm-push" style={{ background: 'var(--bg)' }}>
        <div className="ctm-scroll">
          <div className="ctm-safe-top" />
          <div className="ctm-floatbar" style={{ position: 'sticky', top: 0, background: 'linear-gradient(180deg, color-mix(in oklab, var(--bg) 92%, transparent), transparent)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}>
            <button className="ctm-glassbtn" onClick={onBack} style={{ background: 'var(--surface)', color: 'var(--ink)', boxShadow: 'var(--shadow)' }}><Icon name="chevl" size={20} /></button>
            <span className="ctm-eyebrow">Memory playback</span>
            <button className="ctm-glassbtn" style={{ background: 'var(--surface)', color: 'var(--ink)', boxShadow: 'var(--shadow)' }}><Icon name="dots" size={20} /></button>
          </div>

          <div style={{ padding: '4px 18px 6px' }}>
            <div className="ctm-otd" style={{ margin: 0 }}>
              <div className="ctm-otd-img"><img src={img(onThisDay.cover, 900, 560)} alt="" /></div>
              <div className="ctm-otd-scrim" />
              <div className="ctm-otd-body" style={{ paddingTop: 112 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                  <Icon name="spark" size={15} />
                  <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{onThisDay.years}</span>
                </div>
                <h2 className="ctm-serif" style={{ fontSize: 30, fontWeight: 500, lineHeight: 1.05, marginBottom: 9 }}>{onThisDay.title}</h2>
                <p style={{ fontSize: 14.5, lineHeight: 1.5, opacity: 0.92, maxWidth: 320 }}>{onThisDay.summary}</p>
              </div>
            </div>
          </div>

          <div className="ctm-aibox" style={{ marginTop: 16 }}>
            <div className="ctm-aibox-head"><Icon name="spark" size={15} style={{ color: 'var(--accent)' }} /><span className="ctm-aibox-title">Playback</span></div>
            <p>The app is turning this into a short memory reel so you can open any moment from the recap and inspect the original capture.</p>
          </div>

          <div style={{ padding: '24px 22px 12px' }}><span className="ctm-eyebrow">Highlights from today</span></div>
          {highlights.map((m, i) => (
            <window.MomentCard key={m.id} m={m} index={i} fav={false} onOpen={onOpen} onFav={() => {}} />
          ))}

          <div style={{ padding: '20px 22px 12px' }}><span className="ctm-eyebrow">Other recaps</span></div>
          <div style={{ display: 'flex', gap: 14, overflowX: 'auto', padding: '0 18px 8px' }}>
            {memoryRecaps.map(r => (
              <div key={r.id} className="press" style={{ flex: '0 0 230px', borderRadius: 20, overflow: 'hidden', position: 'relative', boxShadow: 'var(--shadow)' }} onClick={onBack}>
                <div className="ctm-photo" style={{ aspectRatio: '1 / 1.25' }}><img src={img(r.cover, 480, 600)} alt="" /></div>
                <div className="ctm-colcard-scrim" />
                <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 16, color: '#fff' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', opacity: 0.85, marginBottom: 5 }}>{r.kicker}</div>
                  <div className="ctm-serif" style={{ fontSize: 20, fontWeight: 500, lineHeight: 1.1 }}>{r.title}</div>
                  <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{r.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: '22px 22px 8px' }}>
            <button className="ctm-btn" onClick={onBack}>Back to memories</button>
          </div>
          <div className="ctm-safe-bot" />
        </div>
      </div>
    );
  }

  Object.assign(window, { MemoriesScreen, MemoryReplayScreen });
})();
