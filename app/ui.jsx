// ui.jsx — shared presentational components
(function () {
  const { img } = window.CTM;
  const Icon = window.Icon;

  function Photo({ seed, w = 800, h = 800, alt = '', style, className }) {
    return (
      <div className={'ctm-photo ' + (className || '')} style={style}>
        <img src={img(seed, w, Math.round(h))} alt={alt} loading="lazy" />
      </div>
    );
  }

  function Wave({ n = 38, color }) {
    // deterministic pseudo-random heights
    const bars = [];
    let s = 7;
    for (let i = 0; i < n; i++) {
      s = (s * 9301 + 49297) % 233280;
      const r = s / 233280;
      bars.push(18 + Math.round(r * 80));
    }
    return (
      <div className="ctm-wave" style={{ color }}>
        {bars.map((b, i) => <span key={i} style={{ height: b + '%' }} />)}
      </div>
    );
  }

  function MetaRow({ m }) {
    return (
      <div className="ctm-metarow">
        <span>{m.time}</span>
        {m.place && <><i className="ctm-dot" /><Icon name="pin" size={13} stroke={1.8} /><span>{m.place}</span></>}
        {m.collection && <><i className="ctm-dot" /><span>{m.collection}</span></>}
      </div>
    );
  }

  function TypeBadge({ m }) {
    return (
      <span className="ctm-typebadge">
        <Icon name={m.icon} size={14} stroke={1.9} />
        {m.kind}
      </span>
    );
  }

  // ---- Moment card (varies by type) ----
  function MomentCard({ m, fav, onOpen, onFav, index = 0 }) {
    const isFav = fav;

    if (m.type === 'audio') {
      return (
        <article className="ctm-moment ctm-rise" style={{ animationDelay: index * 55 + 'ms' }}>
          <div className="ctm-card press" style={{ padding: '16px 16px 15px' }} onClick={() => onOpen(m)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <button className="ctm-iconbtn" style={{ background: 'var(--accent)', color: 'var(--on-accent)', boxShadow: 'none', width: 46, height: 46 }}
                onClick={(e) => { e.stopPropagation(); onOpen(m); }}>
                <Icon name="play" size={20} fill="currentColor" stroke={0} />
              </button>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="ctm-moment-title" style={{ fontSize: 17 }}>{m.title}</div>
                <div className="ctm-metarow" style={{ marginTop: 4 }}><span>{m.time}</span><i className="ctm-dot" /><span>{m.duration}</span></div>
              </div>
            </div>
            <div style={{ marginTop: 12, color: 'var(--accent)' }}><Wave n={42} /></div>
            <div className="ctm-moment-sum" style={{ marginTop: 10 }}>
              <span className="ctm-ai"><Icon name="spark" size={13} /> AI summary</span> &nbsp;{m.summary}
            </div>
          </div>
        </article>
      );
    }

    if (m.type === 'note') {
      return (
        <article className="ctm-moment ctm-rise" style={{ animationDelay: index * 55 + 'ms' }}>
          <div className="ctm-note press" onClick={() => onOpen(m)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span className="ctm-ai" style={{ color: 'var(--ink-faint)' }}><Icon name="note" size={14} /> {m.title}</span>
              <span style={{ marginLeft: 'auto' }} className="ctm-meta">{m.time}</span>
            </div>
            <p className="ctm-note-text">"{m.noteText}"</p>
            <div style={{ display: 'flex', gap: 7, marginTop: 14, flexWrap: 'wrap' }}>
              {m.tags.slice(0, 3).map(t => <span key={t} className="ctm-tag">{t}</span>)}
            </div>
          </div>
        </article>
      );
    }

    if (m.type === 'file') {
      return (
        <article className="ctm-moment ctm-rise" style={{ animationDelay: index * 55 + 'ms' }}>
          <div className="ctm-card press" style={{ padding: 16 }} onClick={() => onOpen(m)}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ width: 52, height: 64, borderRadius: 10, background: 'var(--accent-tint)', color: 'var(--accent)', display: 'grid', placeItems: 'center', flex: 'none', boxShadow: 'inset 0 0 0 1px var(--line)' }}>
                <Icon name="file" size={26} stroke={1.6} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="ctm-moment-title" style={{ fontSize: 18 }}>{m.title}</div>
                <div className="ctm-metarow" style={{ marginTop: 5 }}><span>{m.fileName}</span><i className="ctm-dot" /><span>{m.fileMeta}</span></div>
              </div>
            </div>
            <div className="ctm-moment-sum" style={{ marginTop: 12 }}>
              <span className="ctm-ai"><Icon name="spark" size={13} /> Transcribed</span> &nbsp;{m.summary}
            </div>
          </div>
        </article>
      );
    }

    // photo / video / screenshot
    const ar = `1 / ${m.ratio || 1}`;
    return (
      <article className="ctm-moment ctm-rise" style={{ animationDelay: index * 55 + 'ms' }}>
        <div className="press" onClick={() => onOpen(m)}>
          <div className="ctm-photo ctm-moment-media" style={{ aspectRatio: ar }}>
            <img src={img(m.cover, 820, Math.round(820 * (m.ratio || 1)))} alt={m.title} loading="lazy" />
            <TypeBadge m={m} />
            <button className="ctm-fav" onClick={(e) => { e.stopPropagation(); onFav(m.id); }}>
              <Icon name="heart" size={17} fill={isFav ? '#ff6b6b' : 'none'} stroke={isFav ? 0 : 1.9} style={{ color: isFav ? '#ff6b6b' : '#fff' }} />
            </button>
            {m.type === 'video' && (
              <>
                <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', zIndex: 2 }}>
                  <div className="ctm-glassbtn" style={{ width: 56, height: 56 }}><Icon name="play" size={24} fill="#fff" stroke={0} /></div>
                </div>
                <span className="ctm-mediapill"><Icon name="clock" size={13} />{m.duration}</span>
              </>
            )}
            {(m.type === 'photo') && m.count > 1 && (
              <span className="ctm-mediapill"><Icon name="image" size={13} />{m.count}</span>
            )}
          </div>
          <div className="ctm-moment-body">
            <div className="ctm-moment-title">{m.title}</div>
            <div className="ctm-moment-sum">
              <span className="ctm-ai"><Icon name="spark" size={13} /> AI</span> &nbsp;{m.summary}
            </div>
            <MetaRow m={m} />
          </div>
        </div>
      </article>
    );
  }

  Object.assign(window, { Photo, Wave, MomentCard, MetaRow, TypeBadge });
})();
