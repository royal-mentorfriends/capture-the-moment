// detail.jsx — moment detail + AI summary
(function () {
  const Icon = window.Icon;
  const { img, moments } = window.CTM;

  function DetailScreen({ m, fav, onFav, onClose }) {
    const [idx, setIdx] = React.useState(0);
    const photos = m.photos && m.photos.length ? m.photos : [m.cover].filter(Boolean);
    const ar = m.ratio || 1.1;

    const onScroll = (e) => {
      const w = e.target.clientWidth;
      setIdx(Math.round(e.target.scrollLeft / w));
    };

    const related = moments.filter(x => x.id !== m.id && x.collection === m.collection).slice(0, 3);
    const hasMedia = m.type === 'photo' || m.type === 'video' || m.type === 'screenshot';

    return (
      <div className="ctm-push">
        <div className="ctm-scroll" style={{ scrollBehavior: 'auto' }}>
          {/* Hero */}
          {hasMedia ? (
            <div style={{ position: 'relative' }}>
              <div onScroll={onScroll} style={{ display: 'flex', overflowX: 'auto', scrollSnapType: 'x mandatory', aspectRatio: `1 / ${Math.min(ar, 1.25)}`, background: 'var(--photo-bg)' }}>
                {photos.map((p, i) => (
                  <div key={i} className="ctm-photo" style={{ flex: '0 0 100%', scrollSnapAlign: 'center' }}>
                    <img src={img(p, 860, Math.round(860 * Math.min(ar, 1.25)))} alt="" />
                  </div>
                ))}
              </div>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,14,8,0.32), rgba(20,14,8,0) 22%)', pointerEvents: 'none' }} />
              {m.type === 'video' && (
                <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
                  <div className="ctm-glassbtn" style={{ width: 62, height: 62 }}><Icon name="play" size={26} fill="#fff" stroke={0} /></div>
                </div>
              )}
              {photos.length > 1 && (
                <div className="ctm-pager" style={{ position: 'absolute', left: 0, right: 0, bottom: 14 }}>
                  {photos.map((_, i) => <i key={i} className={i === idx ? 'on' : ''} />)}
                </div>
              )}
            </div>
          ) : (
            <div style={{ height: 'calc(var(--safe-top) + 8px)' }} />
          )}

          {/* Title block */}
          <div style={{ padding: '20px 22px 6px' }}>
            <div className="ctm-metarow" style={{ marginTop: 0, marginBottom: 8 }}>
              <Icon name={m.icon} size={14} /><span>{m.kind}</span>
              <i className="ctm-dot" /><span>{m.dayLabel}</span><i className="ctm-dot" /><span>{m.time}</span>
            </div>
            <h1 className="ctm-serif" style={{ fontSize: 30, fontWeight: 500, lineHeight: 1.08, letterSpacing: '-0.015em' }}>{m.title}</h1>
            {m.place && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 11, color: 'var(--ink-soft)', fontSize: 13.5 }}>
                <Icon name="pin" size={15} /> {m.place}
              </div>
            )}
          </div>

          {/* Note text / audio / file inline */}
          {m.type === 'note' && (
            <div style={{ padding: '10px 22px 4px' }}>
              <p className="ctm-serif" style={{ fontSize: 20, lineHeight: 1.5 }}>"{m.noteText}"</p>
            </div>
          )}
          {m.type === 'audio' && (
            <div style={{ margin: '12px 18px 4px', padding: '16px', borderRadius: 18, background: 'var(--surface)', boxShadow: 'var(--shadow)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <button className="ctm-iconbtn" style={{ background: 'var(--accent)', color: 'var(--on-accent)', boxShadow: 'none' }}><Icon name="play" size={20} fill="currentColor" stroke={0} /></button>
                <div style={{ flex: 1, color: 'var(--accent)' }}><window.Wave n={46} /></div>
                <span className="ctm-meta">{m.duration}</span>
              </div>
              {m.transcript && <p className="ctm-serif" style={{ fontSize: 16, lineHeight: 1.5, marginTop: 14, color: 'var(--ink-soft)' }}>{m.transcript}</p>}
            </div>
          )}

          {/* AI summary */}
          <div style={{ marginTop: 16 }}>
            <div className="ctm-aibox">
              <div className="ctm-aibox-head">
                <Icon name="spark" size={16} style={{ color: 'var(--accent)' }} />
                <span className="ctm-aibox-title">AI summary</span>
              </div>
              <p>{m.summary}</p>
            </div>
          </div>

          {/* Tags */}
          {m.tags && (
            <div style={{ padding: '20px 22px 4px' }}>
              <span className="ctm-eyebrow">Auto-tags</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 11 }}>
                {m.tags.map(t => <span key={t} className="ctm-tag"><Icon name="spark" size={12} /> {t}</span>)}
              </div>
            </div>
          )}

          {/* People + collection */}
          {(m.people || m.collection) && (
            <div className="ctm-list" style={{ marginTop: 20 }}>
              {m.people && (
                <div className="ctm-row">
                  <div className="ctm-row-ico"><Icon name="people" size={18} /></div>
                  <div className="ctm-row-main"><div className="ctm-row-title">{m.people.join(', ')}</div><div className="ctm-row-sub">Recognized {m.people.length > 1 ? 'people' : 'person'}</div></div>
                </div>
              )}
              {m.collection && (
                <div className="ctm-row press">
                  <div className="ctm-row-ico"><Icon name="layers" size={18} /></div>
                  <div className="ctm-row-main"><div className="ctm-row-title">{m.collection}</div><div className="ctm-row-sub">Part of this collection</div></div>
                  <Icon name="chevr" size={18} style={{ color: 'var(--ink-faint)' }} />
                </div>
              )}
            </div>
          )}

          {/* Related */}
          {related.length > 0 && (
            <>
              <div style={{ padding: '24px 22px 12px' }}><span className="ctm-eyebrow">From the same collection</span></div>
              <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '0 18px 6px' }}>
                {related.map(r => (
                  <div key={r.id} style={{ flex: '0 0 130px' }}>
                    <div className="ctm-photo" style={{ aspectRatio: '1/1', borderRadius: 16 }}>
                      <img src={img(r.cover || r.photos?.[0] || 'ctm-x', 280, 280)} alt="" />
                    </div>
                    <div className="ctm-serif" style={{ fontSize: 14, marginTop: 7, lineHeight: 1.2 }}>{r.title}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div style={{ height: 96 }} />
        </div>

        {/* Floating top bar */}
        <div className="ctm-floatbar">
          <button className="ctm-glassbtn" onClick={onClose} style={hasMedia ? {} : { background: 'var(--surface)', color: 'var(--ink)', boxShadow: 'var(--shadow)' }}><Icon name="chevl" size={20} /></button>
          <button className="ctm-glassbtn" style={hasMedia ? {} : { background: 'var(--surface)', color: 'var(--ink)', boxShadow: 'var(--shadow)' }}><Icon name="dots" size={20} /></button>
        </div>

        {/* Action bar */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 6, padding: '12px 18px calc(var(--safe-bottom) + 8px)', background: 'color-mix(in oklab, var(--bg) 86%, transparent)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderTop: '1px solid var(--line-soft)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="ctm-iconbtn press" onClick={() => onFav(m.id)}>
            <Icon name="heart" size={20} fill={fav ? '#ff6b6b' : 'none'} stroke={fav ? 0 : 1.8} style={{ color: fav ? '#ff6b6b' : 'var(--ink)' }} />
          </button>
          <button className="ctm-iconbtn press"><Icon name="layers" size={20} /></button>
          <button className="ctm-btn press" style={{ flex: 1, height: 48 }}><Icon name="share" size={18} /> Share moment</button>
        </div>
      </div>
    );
  }

  window.DetailScreen = DetailScreen;
})();
