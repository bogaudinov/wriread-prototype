import '../styles/skeleton.css'

export function SkeletonPostCard() {
  return (
    <div className="sk-post">
      <div className="sk-post__head">
        <div className="sk sk-circle" style={{ width: 40, height: 40 }} />
        <div className="sk-post__meta">
          <div className="sk" style={{ width: 110, height: 13 }} />
          <div className="sk" style={{ width: 64, height: 11, marginTop: 5 }} />
        </div>
      </div>
      <div className="sk" style={{ width: '68%', height: 18, marginTop: 14 }} />
      <div className="sk sk-thumb-full" />
      <div className="sk" style={{ width: '100%', height: 12, marginTop: 10 }} />
      <div className="sk" style={{ width: '85%',  height: 12, marginTop: 6 }} />
      <div className="sk" style={{ width: '60%',  height: 12, marginTop: 6 }} />
      <div className="sk-post__actions">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="sk" style={{ width: 42, height: 16 }} />
        ))}
      </div>
    </div>
  )
}

export function SkeletonProfileHeader() {
  return (
    <div className="sk-profile">
      <div className="sk-profile__row">
        <div className="sk sk-circle" style={{ width: 78, height: 78 }} />
        <div className="sk-profile__stats">
          {[0, 1, 2].map(i => (
            <div key={i} className="sk-profile__stat">
              <div className="sk" style={{ width: 38, height: 18 }} />
              <div className="sk" style={{ width: 52, height: 11, marginTop: 4 }} />
            </div>
          ))}
        </div>
      </div>
      <div className="sk" style={{ width: 80,   height: 13, marginTop: 14 }} />
      <div className="sk" style={{ width: '88%', height: 13, marginTop: 8  }} />
      <div className="sk" style={{ width: '65%', height: 13, marginTop: 5  }} />
      <div className="sk-profile__btn-row">
        <div className="sk" style={{ flex: 1, height: 36, borderRadius: 99 }} />
        <div className="sk" style={{ flex: 1, height: 36, borderRadius: 99 }} />
      </div>
    </div>
  )
}
