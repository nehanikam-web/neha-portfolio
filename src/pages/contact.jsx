import React from 'react';
import {mount,PageHead,out,resume} from '../layout';

const ways=[['Email','nehanikam.web@gmail.com','mailto:nehanikam.web@gmail.com'],
['LinkedIn','neha-nikam-741038344','https://linkedin.com/in/neha-nikam-741038344'],
['GitHub','nehanikam-web','https://github.com/nehanikam-web'],
['Resume','Download PDF',resume]];

mount('contact',<>
  <PageHead eyebrow="Say hello" title="Contact me">I am looking for an entry-level Software Developer role. Write to me any time.</PageHead>
  <section className="wrap"><div className="skills">
    {ways.map(([k,v,href])=><a className="card way" key={k} href={href} {...(href.startsWith('http')?out:{})} {...(href===resume?{download:true}:{})}><h3>{k}</h3><p>{v}</p></a>)}
  </div></section>
</>);
