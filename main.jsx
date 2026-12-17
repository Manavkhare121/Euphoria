import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const brands = [
  {
    name: 'NK Garments',
    whatsapp: import.meta.env.VITE_WHATSAPP || 'https://chat.whatsapp.com/LgeubFc0Nm2ERfPjaDYZY8',
    review: import.meta.env.VITE_NK_REVIEW || 'https://search.google.com/local/writereview?placeid=ChIJAfl8za1DfDkRx9x1mIov4_I',
    instagram: import.meta.env.VITE_NK_INSTAGRAM || 'https://www.instagram.com/nk_garment?fqnt=MW1kb2NmMHBjZ2Zqcg=='
  },
  {
    name: 'Euphoria Closet',
    whatsapp: 'https://chat.whatsapp.com/D46ryyHiaaR3Hr1voQFNCW',
    review: import.meta.env.VITE_EUPHORIA_REVIEW || 'https://search.google.com/local/writereview?placeid=ChIJR3-QBklDfDkREsfqD3bEC70',
    instagram: import.meta.env.VITE_EUPHORIA_INSTAGRAM || 'https://www.instagram.com/euphoriacloset_ec?knvt=MmljZjNpYTI1MWZs'
  }
];

function Intro({ finish }) {
  return <main className="intro">
    <div className="shop" onAnimationEnd={event => {
      if (event.animationName === 'shop') finish();
    }}>
      <div className="facade">
        <h1>NK Garments <em>&amp;</em> Euphoria Closet</h1>
        <div className="canopy" aria-hidden="true"/>
        <div className="boutique" aria-hidden="true">
          <div className="display"><i className="jacket"/></div>
          <div className="entrance"/>
          <div className="display"><i className="gown"/></div>
        </div>
      </div>
      <div className="couple entering" aria-hidden="true"/>
      <div className="couple leaving" aria-hidden="true"/>
    </div>
  </main>;
}

function Gallery() {
  return <main>
    <div className="orbit" aria-hidden="true">
      {[0, 1, 2, 3].map(index => (
        <div className="portrait" key={index} style={{
          animationDelay: (-9 * index) + 's',
          '--row': index % 2 ? '100%' : '0%',
          '--phase': (-4 * index) + 's'
        }}>
          <div className="model"/>
        </div>
      ))}
    </div>
    <section>
      {brands.map(brand => <div className="brand" key={brand.name}>
        <h2>{brand.name}</h2>
        <nav aria-label={brand.name}>
          <a href={brand.review} target="_blank" rel="noreferrer"><ServiceIcon name="Google"/>Google Review</a>
          <a href={brand.instagram} target="_blank" rel="noreferrer"><ServiceIcon name="Instagram"/>Instagram</a>
        </nav>
        <a className="whatsapp" href={brand.whatsapp} target="_blank" rel="noreferrer"><ServiceIcon name="WhatsApp"/>WhatsApp</a>
      </div>)}
      
    </section>
  </main>;
}

function App() {
  const [intro, setIntro] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  return intro ? <Intro finish={() => setIntro(false)}/> : <Gallery/>;
}

createRoot(document.getElementById('root')).render(<><App/><img className="credit" src="/adverse-creation.svg" alt="Adverse Creation"/></>);
function ServiceIcon({ name }) {
  const shapes = {
    Google: <path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.5L15.4 17c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22ZM6.4 13.8a6 6 0 0 1 0-3.6V7.6H3.1a10 10 0 0 0 0 8.8l3.3-2.6ZM12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6A6 6 0 0 1 12 6.1Z"/>,
    Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></g>,
    WhatsApp: <><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M3 21l1.3-4.7A9 9 0 1 1 8 20Z"/><path fill="currentColor" d="M8.2 6.7c-.6 0-1.4.9-1.4 2.1 0 2.7 4.1 7.5 7.8 8.1 1.3.2 2.8-.6 3-1.7l.1-.8-3-1.5-1.1 1.3c-1.5-.6-3.1-2-3.9-3.5l1-1.3-1.3-2.7z"/></>
  };
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">{shapes[name]}</svg>;
}




