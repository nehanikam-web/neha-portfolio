import React from 'react';
import {mount,PageHead} from '../layout';
import {skills} from '../data';

mount('skills',<>
  <PageHead eyebrow="What I work with" title="Skills">The tools and technologies I use to build web apps.</PageHead>
  <section className="wrap"><div className="skills">
    {Object.entries(skills).map(([k,v])=><div key={k}><h3>{k}</h3>{v.map(s=><span key={s}>{s}</span>)}</div>)}
  </div></section>
</>);
