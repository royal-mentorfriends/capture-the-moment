// onboarding.jsx — intro flow
(function () {
  const Icon = window.Icon;
  const { img } = window.CTM;

  const SLIDES = [
    { cover: 'ctm-ob-1', kicker: 'Capture the moment', title: 'Every moment,\nin one place.', body: 'Photos, videos, voice, notes, screenshots, files — one calm home for everything you want to keep.' },
    { cover: 'ctm-ob-2', kicker: 'AI does the keeping', title: 'It organizes\nitself.', body: 'AI summarizes, tags, and connects your moments into a searchable timeline — so nothing gets lost again.' },
    { cover: 'ctm-ob-3', kicker: 'A living memory', title: 'Rediscover\nyour story.', body: '“On this day,” smart collections, and gentle reminders bring the right memory back at the right time.' },
  ];

  function Onboarding({ onDone }) {
    const [i, setI] = React.useState(0);
    const last = i === SLIDES.length - 1;
    const s = SLIDES[i];
    return (
      <div className="ctm-ob">
        <div className="ctm-ob-hero">
          <img key={s.cover} src={img(s.cover, 840, 1100)} alt="" className="ctm-fade" />
          <div className="ctm-ob-scrim" />
          <div style={{ position: 'absolute', top: 'calc(var(--safe-top) + 4px)', right: 18 }}>
            <button className="ctm-glassbtn" style={{ width: 'auto', height: 36, padding: '0 14px', fontSize: 13, fontWeight: 600, borderRadius: 18 }} onClick={onDone}>Skip</button>
          </div>
        </div>
        <div className="ctm-ob-body">
          <div key={i} className="ctm-fade">
            <div className="ctm-ai" style={{ marginBottom: 12 }}><Icon name="spark" size={15} /> {s.kicker}</div>
            <h1 className="ctm-hero" style={{ fontSize: 40, whiteSpace: 'pre-line', marginBottom: 14 }}>{s.title}</h1>
            <p style={{ fontSize: 15.5, lineHeight: 1.55, color: 'var(--ink-soft)', maxWidth: 330 }}>{s.body}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 26 }}>
            <div className="ctm-pager">{SLIDES.map((_, k) => <i key={k} className={k === i ? 'on' : ''} />)}</div>
            <button className="press" onClick={() => last ? onDone() : setI(i + 1)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 9, height: 52, padding: last ? '0 24px' : '0 22px', borderRadius: 26, background: 'var(--accent)', color: 'var(--on-accent)', fontSize: 15.5, fontWeight: 600, boxShadow: '0 6px 16px color-mix(in oklab,var(--accent) 38%, transparent)' }}>
              {last ? 'Start capturing' : 'Next'} <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  window.Onboarding = Onboarding;
})();
