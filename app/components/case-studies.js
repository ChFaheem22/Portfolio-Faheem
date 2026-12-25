'use client';
import { useEffect } from 'react';
import { caseStudies } from '../projects/data';
import { Arrow } from './icons';

export default function CaseStudies(){
  useEffect(()=>{
    function revealFromHash(instant=false){
      const hash=window.location.hash.slice(1);
      if(!hash.startsWith('case-study-')) return;
      const target=document.getElementById(hash);
      if(target instanceof HTMLDetailsElement){
        target.open=true;
        requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:instant?'instant':matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
      }
    }
    revealFromHash(true);
    const onHashChange=()=>revealFromHash(false);
    window.addEventListener('hashchange',onHashChange);
    return()=>window.removeEventListener('hashchange',onHashChange);
  },[]);
  return <div className="case-studies embedded-section" aria-label="Project case studies">
    <h3 className="case-studies-title">Project case studies</h3>
    {Object.entries(caseStudies).map(([slug,study])=><details id={`case-study-${slug}`} key={slug} className="case-disclosure">
      <summary><div><h4>{study.title}</h4><p>{study.tagline}</p></div><span className="case-toggle" aria-hidden="true">+</span></summary>
      <div className="caseBody">
        <div className="caseMeta"><div className="metaItem"><div className="k">Role</div><div className="v">{study.role}</div></div><div className="metaItem"><div className="k">Stack</div><div className="v">{study.stack.join(', ')}</div></div></div>
        <h4>The problem</h4><p>{study.problem}</p>
        <h4>The approach</h4><p>{study.solution}</p>
        <h4>Key features</h4><ul>{study.features.map(feature=><li key={feature}>{feature}</li>)}</ul>
        <h4>Challenges</h4><p>{study.challenges}</p>
        {study.testing&&<><h4>Testing</h4><p>{study.testing}</p></>}
        <h4>Lessons learned</h4><p>{study.lessons}</p>
        <div className="caseLinks">{study.demo&&<a className="btn primary" href={study.demo} target="_blank" rel="noopener noreferrer">Live Demo <Arrow up/></a>}{study.github&&<a className="btn outline" href={study.github} target="_blank" rel="noopener noreferrer">View Source <Arrow up/></a>}<a className="btn outline" href={`#${slug}`}>Back to project</a></div>
      </div>
    </details>)}
  </div>;
}
