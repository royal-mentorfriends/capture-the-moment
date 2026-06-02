// collections.jsx — collections grid + search overlay
(function () {
  const Icon = window.Icon;
  const { collections, searchSuggestions, img, moments } = window.CTM;

  function ColCard({ c, onOpen }) {
    return (
      <div className="ctm-colcard press" onClick={() => onOpen(c)}>
        <img src={img(c.cover, 500, 560)} alt="" />
        <div className="ctm-colcard-scrim" />
        {c.smart && (
          <span className="ctm-typebadge" style={{ background: 'rgba(28,22,16,0.4)' }}>
            <Icon name="spark" size={12} /> Smart
          </span>
        )}
        <div className="ctm-colcard-body">
          <div className="ctm-colcard-title">{c.title}</div>
          <div className="ctm-colcard-meta">{c.count} moments · {c.meta}</div>
        </div>
      </div>
    );
  }

  function CollectionsScreen({ onSearch, onOpenCollection }) {
    return (
      <div className="ctm-scroll">
        <div className="ctm-safe-top" />
        <div className="ctm-head">
          <div className="ctm-greet">Organized for you</div>
          <h1 className="ctm-hero">Collections</h1>
        </div>

        <div style={{ padding: '6px 18px 16px' }}>
          <div className="ctm-search press" onClick={onSearch}>
            <Icon name="search" size={18} />
            <span style={{ flex: 1 }}>Search every moment…</span>
            <Icon name="spark" size={17} style={{ color: 'var(--accent)' }} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px 12px' }}>
          <span className="ctm-eyebrow">Smart collections</span>
          <span className="ctm-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--accent)' }}>
            <Icon name="spark" size={13} /> AI-built
          </span>
        </div>

        <div className="ctm-colgrid">
          {collections.map(c => <ColCard key={c.id} c={c} onOpen={onOpenCollection} />)}
        </div>

        <div style={{ padding: '26px 22px 10px' }}>
          <span className="ctm-eyebrow">Browse by type</span>
        </div>
        <div className="ctm-list">
          {[
            { ico: 'image', t: 'Photos & Videos', n: '6,402' },
            { ico: 'mic', t: 'Voice notes', n: '54' },
            { ico: 'note', t: 'Notes & journals', n: '318' },
            { ico: 'file', t: 'Documents', n: '210' },
            { ico: 'pin', t: 'Places', n: '88' },
          ].map((r, i, a) => (
            <div className="ctm-row press" key={r.t} onClick={onSearch}>
              <div className="ctm-row-ico"><Icon name={r.ico} size={19} /></div>
              <div className="ctm-row-main"><div className="ctm-row-title">{r.t}</div></div>
              <span className="ctm-meta">{r.n}</span>
              <Icon name="chevr" size={18} style={{ color: 'var(--ink-faint)' }} />
            </div>
          ))}
        </div>
        <div className="ctm-safe-bot" />
      </div>
    );
  }

  function SearchScreen({ onClose, onOpen, favSet, onFav }) {
    const [q, setQ] = React.useState('');
    const inputRef = React.useRef(null);
    React.useEffect(() => { const t = setTimeout(() => inputRef.current && inputRef.current.focus(), 350); return () => clearTimeout(t); }, []);
    const results = q.trim()
      ? moments.filter(m => {
          const haystack = [m.title, m.summary, m.place, m.collection, ...(m.tags || []), ...(m.people || [])].join(' ').toLowerCase();
          return haystack.includes(q.toLowerCase());
        })
      : [];

    return (
      <div className="ctm-push" style={{ background: 'var(--bg)' }}>
        <div className="ctm-safe-top" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 16px 12px' }}>
          <div className="ctm-search" style={{ flex: 1 }}>
            <Icon name="search" size={18} />
            <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Try “sunsets with Mara”" />
            {q && <button onClick={() => setQ('')} style={{ color: 'var(--ink-faint)' }}><Icon name="close" size={16} /></button>}
          </div>
          <button className="ctm-btn ghost" style={{ padding: 0, fontWeight: 600, color: 'var(--accent)' }} onClick={onClose}>Done</button>
        </div>

        <div className="ctm-scroll" style={{ paddingTop: 4 }}>
          {!q && (
            <>
              <div style={{ margin: '4px 18px 18px', padding: '16px 17px', borderRadius: 18, background: 'var(--accent-tint)', border: '1px solid color-mix(in oklab,var(--accent) 20%, transparent)' }}>
                <div className="ctm-ai" style={{ marginBottom: 7 }}><Icon name="spark" size={14} /> Ask your memory anything</div>
                <p style={{ fontSize: 15, lineHeight: 1.5, color: 'var(--ink)' }}>“Show me rainy days,” “every meal with June,” or “what did Dad say about the lake house?”</p>
              </div>
              <div style={{ padding: '4px 22px 10px' }}><span className="ctm-eyebrow">Suggested</span></div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, padding: '0 18px 18px' }}>
                {searchSuggestions.map(s => (
                  <button key={s} className="ctm-chip" onClick={() => setQ(s)}>
                    <Icon name="search" size={13} /> {s}
                  </button>
                ))}
              </div>
            </>
          )}
          {q && (
            <>
              <div style={{ padding: '2px 22px 8px' }}>
                <span className="ctm-meta">{results.length} {results.length === 1 ? 'moment' : 'moments'} for “{q}”</span>
              </div>
              {results.map((m, i) => (
                <window.MomentCard key={m.id} m={m} index={i} fav={favSet.has(m.id)} onOpen={onOpen} onFav={onFav} />
              ))}
              {!results.length && (
                <div style={{ textAlign: 'center', padding: '48px 30px', color: 'var(--ink-faint)' }}>
                  <Icon name="search" size={30} />
                  <p className="ctm-serif" style={{ fontSize: 17, fontStyle: 'italic', marginTop: 12 }}>No moments yet — try “sunrise” or “Mara.”</p>
                </div>
              )}
            </>
          )}
          <div className="ctm-safe-bot" />
        </div>
      </div>
    );
  }

  function CollectionDetailScreen({ c, onBack, onOpen, favSet, onFav }) {
    const lower = c.title.toLowerCase();
    const items = moments.filter(m => {
      if (m.collection === c.title) return true;
      if (lower.includes('mara')) return Array.isArray(m.people) && m.people.includes('Mara');
      if (lower.includes('dad')) return Array.isArray(m.people) && m.people.includes('Dad');
      if (lower.includes('voice')) return m.type === 'audio';
      if (lower.includes('recipe')) return (m.collection || '').toLowerCase().includes('recipe');
      if (lower.includes('lisbon')) return (m.collection || '').toLowerCase().includes('lisbon');
      return false;
    });
    return (
      <div className="ctm-push" style={{ background: 'var(--bg)' }}>
        <div className="ctm-scroll">
          <div className="ctm-safe-top" />
          <div className="ctm-floatbar" style={{ position: 'sticky', top: 0, background: 'linear-gradient(180deg, color-mix(in oklab, var(--bg) 92%, transparent), transparent)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}>
            <button className="ctm-glassbtn" onClick={onBack} style={{ background: 'var(--surface)', color: 'var(--ink)', boxShadow: 'var(--shadow)' }}><Icon name="chevl" size={20} /></button>
            <span className="ctm-eyebrow">Collection</span>
            <button className="ctm-glassbtn" style={{ background: 'var(--surface)', color: 'var(--ink)', boxShadow: 'var(--shadow)' }}><Icon name="dots" size={20} /></button>
          </div>

          <div style={{ padding: '4px 18px 16px' }}>
            <div className="ctm-colcard" style={{ aspectRatio: '1/0.92' }}>
              <img src={img(c.cover, 900, 820)} alt="" />
              <div className="ctm-colcard-scrim" />
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 18, color: '#fff' }}>
                <div className="ctm-typebadge" style={{ position: 'static', display: 'inline-flex', marginBottom: 10, background: 'rgba(28,22,16,0.42)' }}>
                  <Icon name={c.smart ? 'spark' : 'layers'} size={12} /> {c.smart ? 'Smart collection' : 'Collection'}
                </div>
                <h1 className="ctm-serif" style={{ fontSize: 30, fontWeight: 500, lineHeight: 1.05, marginBottom: 8 }}>{c.title}</h1>
                <p style={{ fontSize: 14.5, lineHeight: 1.5, maxWidth: 320, opacity: 0.92 }}>{c.count} moments · {c.meta}</p>
              </div>
            </div>
          </div>

          <div className="ctm-aibox" style={{ marginBottom: 18 }}>
            <div className="ctm-aibox-head"><Icon name="spark" size={15} style={{ color: 'var(--accent)' }} /><span className="ctm-aibox-title">AI collection notes</span></div>
            <p>Moments in this collection are grouped from your timeline so you can open a memory, favorite anything important, or jump back to the original capture.</p>
          </div>

          <div style={{ padding: '0 22px 12px' }}><span className="ctm-eyebrow">Moments in this collection</span></div>
          {items.length ? (
            items.map((m, i) => (
              <window.MomentCard key={m.id} m={m} index={i} fav={favSet.has(m.id)} onOpen={onOpen} onFav={onFav} />
            ))
          ) : (
            <div style={{ padding: '40px 22px', textAlign: 'center', color: 'var(--ink-soft)' }}>
              <Icon name="layers" size={28} />
              <p className="ctm-serif" style={{ fontSize: 18, fontStyle: 'italic', marginTop: 12 }}>No moments are filed here yet.</p>
            </div>
          )}

          <div className="ctm-safe-bot" />
        </div>
      </div>
    );
  }

  Object.assign(window, { CollectionsScreen, CollectionDetailScreen, SearchScreen });
})();
