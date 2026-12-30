import React from 'react';
import {mount,PageHead,resume} from '../layout';

mount('about',<>
  <PageHead eyebrow="About me" title="Hi, I'm Neha">A MERN stack developer from Pune, Maharashtra.</PageHead>
  <section className="wrap">
    <div className="card">
      <p>I am a B.Sc. Computer Science graduate (2026) from Vidya Pratishthan Commerce and Science College, Indapur, and a MERN stack developer. I like building complete web apps, from the screens people use to the server and database behind them.</p>
      <p>On the frontend I work with React.js, React Router, Vite, Axios and Tailwind CSS, with attention to responsive design. On the backend I use Node.js and Express.js to build REST APIs, and MongoDB with Mongoose to design schemas and store data.</p>
      <p>I am looking for an entry-level Software Developer role where I can use these skills, work on real products and keep learning from a team.</p>
      <a className="btn" href={resume} download>Download resume</a>
    </div>
    <h2 className="title">What I do</h2>
    <div className="skills">{[['Frontend','Responsive user websites and admin panels in React.'],
      ['Backend and database','REST APIs with Express.js, and data modelling in MongoDB with Mongoose.'],
      ['Security','JWT login, password hashing with bcrypt and role-based access.'],
      ['Deployment','Frontend, admin panel and backend deployed separately on Vercel with MongoDB Atlas.']].map(([k,v])=><div key={k}><h3>{k}</h3><p>{v}</p></div>)}</div>
    <h2 className="title">What I have built</h2>
    <div className="card">
      <p><b>DreamsOnWheel</b> is a car rental system. The booking flow checks date overlaps so two customers cannot book the same car, the server calculates price, GST and deposit, and customers get email notifications.</p>
      <p><b>WanderWise</b> is a travel guide and trip planner for Indian destinations, with an interactive map, live weather, a wishlist, reviews and a day-wise planner.</p>
      <a className="btn" href="/projects.html">See my projects</a>
    </div>
    <h2 className="title">Education</h2>
    <div className="card"><h3>B.Sc. Computer Science, 2026</h3><p>Vidya Pratishthan Commerce and Science College, Indapur. CGPA 7.66</p></div>
    <h2 className="title">Strengths</h2>
    <div className="chips">{['Problem Solving','Quick Learner','Communication','Time Management','Attention to Detail'].map(s=><span key={s}>{s}</span>)}</div>
    <h2 className="title">Languages</h2>
    <div className="chips">{['Marathi','Hindi','English'].map(s=><span key={s}>{s}</span>)}</div>
  </section>
</>);
