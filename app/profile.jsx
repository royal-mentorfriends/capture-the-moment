// profile.jsx — profile & settings
(function () {
  const Icon = window.Icon;
  const { profile, img } = window.CTM;

  function Switch({ on, onClick }) {
    return <button className={'ctm-switch' + (on ? ' on' : '')} onClick={onClick}><i /></button>;
  }

  function Row({ ico, t, sub, right, onClick, last }) {
    return (
      <div className="ctm-row press" onClick={onClick}>
        <div className="ctm-row-ico"><Icon name={ico} size={19} /></div>
        <div className="ctm-row-main">
          <div className="ctm-row-title">{t}</div>
          {sub && <div className="ctm-row-sub">{sub}</div>}
        </div>
        {right}
      </div>
    );
  }

  function ProfileScreen({ theme, onToggleTheme }) {
    const [sw, setSw] = React.useState({ reminders: true, summaries: true, smart: true, backup: true });
    const t = (k) => setSw(s => ({ ...s, [k]: !s[k] }));
    const chev = <Icon name="chevr" size={18} style={{ color: 'var(--ink-faint)' }} />;

    return (
      <div className="ctm-scroll">
        <div className="ctm-safe-top" />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '14px 22px 20px', textAlign: 'center' }}>
          <div className="ctm-photo" style={{ width: 92, height: 92, borderRadius: '50%', boxShadow: 'var(--shadow-lg)' }}>
            <img src={img(profile.avatar, 200, 200)} alt="" />
          </div>
          <h1 className="ctm-serif" style={{ fontSize: 27, fontWeight: 500, marginTop: 14 }}>{profile.name}</h1>
          <div className="ctm-meta" style={{ marginTop: 2 }}>{profile.handle} · Member since 2021</div>
        </div>

        <div className="ctm-stats">
          {profile.stats.map(s => (
            <div className="ctm-stat" key={s.l}><b className="ctm-serif">{s.n}</b><span>{s.l}</span></div>
          ))}
        </div>

        <div style={{ padding: '24px 22px 9px' }}><span className="ctm-eyebrow">Memory & AI</span></div>
        <div className="ctm-list">
          <Row ico="bell" t="Memory reminders" sub="Resurface moments on this day" right={<Switch on={sw.reminders} onClick={() => t('reminders')} />} />
          <Row ico="spark" t="AI summaries & tags" sub="Auto-describe new captures" right={<Switch on={sw.summaries} onClick={() => t('summaries')} />} />
          <Row ico="layers" t="Smart collections" sub="Group moments automatically" right={<Switch on={sw.smart} onClick={() => t('smart')} />} />
        </div>

        <div style={{ padding: '24px 22px 9px' }}><span className="ctm-eyebrow">Storage & privacy</span></div>
        <div className="ctm-list">
          <Row ico="cloud" t="Backup & sync" sub="64.2 GB · last synced 2m ago" right={<Switch on={sw.backup} onClick={() => t('backup')} />} />
          <Row ico="lock" t="Privacy & sharing" sub="Private by default" right={chev} />
          <Row ico="link" t="Connected sources" sub="Photos, Drive, Voice Memos" right={chev} />
        </div>

        <div style={{ padding: '24px 22px 9px' }}><span className="ctm-eyebrow">App</span></div>
        <div className="ctm-list">
          <Row ico={theme === 'dark' ? 'moon' : 'sun'} t="Appearance" sub={theme === 'dark' ? 'Evening' : 'Daylight'}
            right={
              <button className={'ctm-switch' + (theme === 'dark' ? ' on' : '')} onClick={onToggleTheme}><i /></button>
            } />
          <Row ico="people" t="Shared with me" sub="3 people" right={chev} />
          <Row ico="download" t="Export your memories" right={chev} />
        </div>

        <div style={{ textAlign: 'center', padding: '26px 0 6px' }}>
          <span className="ctm-serif" style={{ fontSize: 15, fontStyle: 'italic', color: 'var(--ink-faint)' }}>Capture anything. Remember everything.</span>
        </div>
        <div className="ctm-safe-bot" />
      </div>
    );
  }

  window.ProfileScreen = ProfileScreen;
})();
