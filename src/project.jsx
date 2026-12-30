import React from 'react';
import {mount,PageHead,out} from './layout';
import {projects} from './data';
import {shotsOf} from './shots';

export function showProject(id){
  const i=projects.findIndex(p=>p.id===id);
  const p=projects[i], next=projects[(i+1)%projects.length];
  const shots=shotsOf(id);
  mount('projects',<>
    <PageHead eyebrow={p.tag} title={p.name}>{p.text}</PageHead>
    <section className="wrap">
      <a className="btn" href={p.live} {...out}>Live site</a><a className="btn line" href={p.code} {...out}>Code</a>
      <h2 className="title">Features</h2>
      <ul className="features">{p.points.map(x=><li key={x}>{x}</li>)}</ul>
      <h2 className="title">Screenshots</h2>
      {shots.length>0&&<p className="hint">Tap a screenshot to see it in full.</p>}
      {shots.length?<div className="gallery">{shots.map((src,n)=><a key={src} href={src} {...out}><img src={src} alt={`${p.name} screenshot ${n+1}`} loading="lazy"/></a>)}</div>
        :<div className="card">Screenshots are coming soon. Meanwhile, visit the live site.</div>}
      <p className="next"><a href="/projects.html">← All projects</a><a href={`/${next.id}.html`}>Next: {next.name} →</a></p>
    </section>
  </>);
}
