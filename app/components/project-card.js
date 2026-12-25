'use client';
import Image from 'next/image';
import { Arrow, Mark } from './icons';
const categories = {'quickserve':'Full-stack web app','drivego':'Mobile app','autosmart-ai':'AI & machine learning','car-rental-system':'Database systems','blog-app':'Web development'};
export default function ProjectCard({ project }) {
  const detail=project.hasCaseStudy ? `#case-study-${project.slug}` : null;
  const primary=detail || project.demo || project.github;
  const external=primary?.startsWith('http');
  const label=project.hasCaseStudy?'Read case study':'Open project';
  const openStudy=()=>{
    if(!detail) return;
    const target=document.querySelector(detail);
    if(target instanceof HTMLDetailsElement)target.open=true;
  };
  return <li id={project.slug} className="pcard rv" style={{"--y":"40px"}}>
    <article className="pa">
      <div className={`project-visual ${project.image?'has-image':''}`} aria-hidden="true">{project.image?<Image src={project.image} alt="" fill sizes="(max-width: 767px) 100vw, 45vw"/>:<Mark/>}</div>
      <div className="pmeta"><span>{categories[project.slug] || project.tagline}</span>{primary?<a className="pbadge" href={primary} onClick={detail?openStudy:undefined} target={external?'_blank':undefined} rel={external?'noopener noreferrer':undefined} aria-label={`${label}: ${project.name}`}><Arrow up/></a>:null}</div>
      <div className="pb"><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.tools.map(tool=><span className="tag" key={tool}>{tool}</span>)}</div>
      <div className="project-actions">{detail&&<a href={detail} onClick={openStudy}>Case study <Arrow up/></a>}{project.demo&&<a href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <Arrow up/></a>}{project.github&&<a href={project.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow up/></a>}</div></div>
    </article>
  </li>;
}
