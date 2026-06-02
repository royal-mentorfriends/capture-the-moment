// home.jsx — timeline feed
(function () {
  const Icon = window.Icon;
  const { moments, days, onThisDay, filters, profile, img } = window.CTM;

  function DayDivider({ d }) {
    return (
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, padding: '8px 22px 14px' }}>
        <span className="ctm-date">{d.label}</span>
        <span style={{ height: 1, flex: 1, background: 'var(--line)' }} />
        <span className="ctm-meta">{d.sub}</span>
      </div>
    );
  }

  function HomeScreen({ extras = [], favSet, onOpen, onFav, onOpenMemory, filter, setFilter, onSearch }) {
    const typeFor = (f) => ({ Photos: ['photo', 'video'], Videos: ['video'], Voice: ['audio'], Notes: ['note'], Docs: ['file'] }[f]);
    const match = (m) => {
      if (filter === 'All') return true;
      if (filter === 'People') return Array.isArray(m.people) && m.people.length > 0;
      if (filter === 'Places') return Boolean(m.place);
      const set = typeFor(filter); return set ? set.includes(m.type) : true;
    };
    return (
      <div className="ctm-scroll">
        <div className="ctm-safe-top" />

        <div className="ctm-head">
          <div className="ctm-head-row">
            <div>
              <div className="ctm-greet">Good morning, Ellis</div>
              <h1 className="ctm-hero">Your <em>timeline</em></h1>
            </div>
            <img className="ctm-avatar" src={img(profile.avatar, 120, 120)} alt="" />
          </div>
        </div>

        <div style={{ padding: '6px 18px 12px' }}>
          <div className="ctm-search press" onClick={onSearch}>
            <Icon name="search" size={18} />
            <span style={{ flex: 1 }}>Search every moment…</span>
            <Icon name="spark" size={17} style={{ color: 'var(--accent)' }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '2px 18px 16px' }}>
          {filters.slice(0, 7).map(f => (
            <button key={f} className={'ctm-chip' + (filter === f ? ' on' : '')} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        {/* On this day */}
        <div className="ctm-otd press" onClick={onOpenMemory}>
          <div className="ctm-otd-img"><img src={img(onThisDay.cover, 820, 520)} alt="" /></div>
          <div className="ctm-otd-scrim" />
          <div className="ctm-otd-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
              <Icon name="spark" size={15} />
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{onThisDay.years}</span>
            </div>
            <h2 className="ctm-serif" style={{ fontSize: 24, fontWeight: 500, lineHeight: 1.1, marginBottom: 7 }}>{onThisDay.title}</h2>
            <p style={{ fontSize: 13.5, lineHeight: 1.5, opacity: 0.92, maxWidth: 300 }}>{onThisDay.summary}</p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, marginTop: 13, fontSize: 13, fontWeight: 600 }}>
              Revisit {onThisDay.count} moments <Icon name="arrow" size={16} />
            </div>
          </div>
        </div>

        {days.map(d => {
          const base = moments.filter(m => m.day === d.key);
          const items = (d.key === 'today' ? [...extras, ...base] : base).filter(match);
          if (!items.length) return null;
          return (
            <React.Fragment key={d.key}>
              <DayDivider d={d} />
              {items.map((m, i) => (
                <window.MomentCard key={m.id} m={m} index={i} fav={favSet.has(m.id)} onOpen={onOpen} onFav={onFav} />
              ))}
            </React.Fragment>
          );
        })}

        <div style={{ textAlign: 'center', padding: '6px 0 8px' }}>
          <span className="ctm-serif" style={{ fontSize: 15, fontStyle: 'italic', color: 'var(--ink-faint)' }}>8,214 moments preserved</span>
        </div>
        <div className="ctm-safe-bot" />
      </div>
    );
  }

  window.HomeScreen = HomeScreen;
})();
