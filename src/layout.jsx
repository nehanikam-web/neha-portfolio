import React from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

export const out={target:'_blank',rel:'noreferrer'};
export const resume='/Neha_Nikam_Resume.pdf';
const links=[['home','/','Home'],['about','/about.html','About'],['projects','/projects.html','Projects'],['skills','/skills.html','Skills'],['contact','/contact.html','Contact']];

function Layout({page,children}){
  return <>
    <nav><a href="/" className="logo">Neha Nikam</a><div>
      {links.map(([id,href,label])=><a key={id} href={href} className={page===id?'active':undefined} aria-current={page===id?'page':undefined}>{label}</a>)}
    </div></nav>
    <main>{children}</main>
    <footer>
      <p>Designed and built by Neha Nikam</p>
      <p><a href="mailto:nehanikam.web@gmail.com">Email</a><a href="https://linkedin.com/in/neha-nikam-741038344" {...out}>LinkedIn</a><a href="https://github.com/nehanikam-web" {...out}>GitHub</a></p>
    </footer>
  </>;
}

export const PageHead=({eyebrow,title,children})=><header className="pagehead">
  <p>{eyebrow}</p><h1>{title}</h1>{children&&<div>{children}</div>}
</header>;

export const mount=(page,content)=>createRoot(document.getElementById('root')).render(<Layout page={page}>{content}</Layout>);
