import './ProfileBanner.css';

export function ProfileBanner({ initials, name, label, detail, heading: Heading = 'h2', children }) {
  return <header className="profile-banner">
    <div className="profile-identity">
      <span className="profile-initials" aria-hidden="true">{initials}</span>
      <div>
        <p className="profile-type">{label}</p>
        <Heading>{name}</Heading>
        {detail && <p>{detail}</p>}
      </div>
    </div>
    {children && <div className="profile-banner-actions">{children}</div>}
  </header>;
}
