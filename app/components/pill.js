import Link from 'next/link';
import { Arrow } from './icons';
export default function Pill({ children, href, onClick, variant='dark', arrow=true, up=false, external=false, type='button' }) {
  const cls = `pill pill-${variant}`;
  const content = <span className={`pill-in ${arrow ? 'arrow' : ''}`}>{children}{arrow && <span className="pill-badge"><Arrow up={up}/></span>}</span>;
  if (href && external) return <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{content}</a>;
  if (href) return <Link className={cls} href={href}>{content}</Link>;
  return <button className={cls} type={type} onClick={onClick}>{content}</button>;
}
