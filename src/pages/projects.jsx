import React from 'react';
import {mount,PageHead,out} from '../layout';
import {projects} from '../data';
import {shotsOf} from '../shots';

mount('projects',<>
  <PageHead eyebrow="My work" title="Projects">Two full-stack MERN applications, each with a user website and an admin panel.</PageHead>
  <section className="wrap">
    {projects.map(p=>{const [cover]=shotsOf(p.id);return <article className="info" key={p.id}>
      <a href={`/${p.id}.html`} className="cover">{cover?<img src={cover} alt={`${p.name} screenshot`}/>:<div className="empty">{p.name} screenshot</div>}</a>
      <div><h3>{p.name}</h3><p className="tag">{p.tag}</p><p>{p.text}</p>
        <a className="btn" href={`/${p.id}.html`}>View details</a><a className="btn line" href={p.live} {...out}>Live site</a></div>
    </article>})}
  </section>
</>);
