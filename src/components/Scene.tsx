// The time-of-day wallpaper; colors come from data-phase on <html> (global.css).
export function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="stars" />
    </div>
  );
}
