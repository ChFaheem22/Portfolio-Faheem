export function Mark({ className = "" }) {
  return <svg className={`ic f ${className}`} aria-hidden="true" viewBox="0 0 48 48"><path d="M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z"/></svg>;
}
export function Arrow({ up = false, className = "" }) {
  return <svg className={`ic ${up ? 'u' : 'r'} ${className}`} viewBox="0 0 24 24" aria-hidden="true"><path d={up ? "M7 17 17 7M8 7h9v9" : "M5 12h14M13 6l6 6-6 6"}/></svg>;
}
export function Globe({ className = "" }) {
  return <svg className={`ic ${className}`} aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.25"/><path d="M12 2.75c2.6 2.3 4 5.8 4 9.25s-1.4 6.95-4 9.25c-2.6-2.3-4-5.8-4-9.25s1.4-6.95 4-9.25zM2.75 12h18.5"/></svg>;
}
export function Dot() {
  return <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/></svg>;
}
