import React from 'react';
import {mount,resume,out} from '../layout';
import {projects} from '../data';
import {shotsOf} from '../shots';

function Slider({p,reverse}){
  const shots=shotsOf(p.id);
  const base=shots.length?shots:[null,null,null];
  const set=Array.from({length:Math.ceil(5/base.length)},()=>base).flat();
  return <div className="band">
    <div className="bandhead"><h2>{p.name}</h2><a href={`/${p.id}.html`}>View project →</a></div>
    <div className="view"><div className={reverse?'track rev':'track'} style={{animationDuration:`${set.length*7}s`}}>
      {[...set,...set].map((src,i)=><a className="shot" key={i} href={`/${p.id}.html`} tabIndex={i<set.length?0:-1} aria-hidden={i<set.length?undefined:true}>
        {src?<img src={src} alt={`${p.name} screenshot`}/>:<div className="empty">{p.name} screenshot</div>}
        <span>{p.tag}</span></a>)}
    </div></div></div>;
}

const email='nehanikam.web@gmail.com';
function send(e){
  e.preventDefault();
  const d=new FormData(e.target);
  window.location.href=`mailto:${email}?subject=${encodeURIComponent('Portfolio message from '+d.get('name'))}&body=${encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+'\n'+d.get('email'))}`;
}

mount('home',<>
  <section className="intro wrap">
    <div>
    <p className="hello">Hello, I am</p>
    <h1>Neha Nikam</h1>
    <h3>MERN Stack Developer from Pune</h3>
    <p>B.Sc. Computer Science graduate (2026). I build full-stack web apps with React, Node.js, Express and MongoDB, and I am looking for an entry-level Software Developer role.</p>
    <a className="btn" href="/projects.html">See my work</a><a className="btn line" href={resume} download>Resume</a>
    </div>
    <img className="photo" src="/neha.webp" alt="Neha Nikam" width="961" height="1448"/>
  </section>
  <section>{projects.map((p,i)=><Slider key={p.id} p={p} reverse={i%2===1}/>)}</section>
  <section className="wrap contact">
    <h2 className="title">Contact Me</h2>
    <div className="cgrid">
      <form className="card" onSubmit={send}>
        <label>Name<input name="name" required/></label>
        <label>Email<input name="email" type="email" required/></label>
        <label>Message<textarea name="message" rows="4" required/></label>
        <button className="btn">Send message</button>
      </form>
      <div className="card">
        <p><b>Email</b><br/><a href={`mailto:${email}`}>{email}</a></p>
        <p><b>LinkedIn</b><br/><a href="https://linkedin.com/in/neha-nikam-741038344" {...out}>neha-nikam-741038344</a></p>
        <p><b>GitHub</b><br/><a href="https://github.com/nehanikam-web" {...out}>nehanikam-web</a></p>
        <p><b>Location</b><br/>Pune, Maharashtra</p>
      </div>
    </div>
  </section>
</>);
