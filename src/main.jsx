import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Heart, Menu, X, ArrowDown, Play, Pause, Music2, Camera, Sparkles,
  LockKeyhole, ChevronLeft, ChevronRight, Star, Headphones, CalendarDays
} from 'lucide-react';
import './styles.css';

const memories = [
  { date: '01 MAY 2023', title: 'The day it all began', note: 'A little moment that became our everything.', src: '/images/pic.png', alt: 'The day it all began' },
  { date: '18 AUG 2023', title: 'Our favourite adventure', note: 'Somewhere between the laughter and the sunset.', src: '/images/pic.png', alt: 'Our favourite adventure' },
  { date: '24 DEC 2024', title: 'A memory to keep', note: 'The kind of day we wish we could live twice.', src: '/images/pic.png', alt: 'A memory to keep' },
];

const galleryPhotos = [
  { src: '/images/pic.png', alt: 'Memory 01' },
  { src: '/images/pic.png', alt: 'Memory 02' },
  { src: '/images/pic.png', alt: 'Memory 03' },
  { src: '/images/pic.png', alt: 'Memory 04' },
  { src: '/images/pic.png', alt: 'Memory 05' },
  { src: '/images/pic.png', alt: 'Memory 06' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const photoTrackRef = useRef(null);
  const musicRef = useRef(null);
  const [musicError, setMusicError] = useState('');

  const closeMenu = () => setMenuOpen(false);
  const toggleMusic = () => {
    const audio = musicRef.current;
    if (!audio) return;

    if (musicOn) {
      audio.pause();
    } else {
      audio.play().catch(() => setMusicError('Unable to play music. Check public/songs/song1.mp3.'));
    }
  };
  const goToPhoto = (index) => {
    const track = photoTrackRef.current;
    const slide = track?.children[index];
    if (!track || !slide) return;

    const trackBounds = track.getBoundingClientRect();
    const slideBounds = slide.getBoundingClientRect();
    track.scrollTo({
      left: track.scrollLeft + slideBounds.left - trackBounds.left + slideBounds.width / 2 - track.clientWidth / 2,
      behavior: 'smooth',
    });
  };
  const updateCurrentSlide = (event) => {
    const track = event.currentTarget;
    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    const closestSlide = Array.from(track.children).reduce((closest, slide, index) => {
      const bounds = slide.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - trackCenter);
      return distance < closest.distance ? { index, distance } : closest;
    }, { index: 0, distance: Infinity });
    setCurrentSlide(closestSlide.index);
  };
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    closeMenu();
  };

  return (
    <div className="site-shell">
      <div className="star-field" aria-hidden="true">
        {Array.from({ length: 34 }).map((_, i) => <span key={i} className={`tiny-star s${i + 1}`} />)}
      </div>

      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="La7dha home">
          <span className="brand-mark">لَحْظَة</span>
          <span className="brand-latin">L A 7 D H A</span>
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <button onClick={() => scrollTo('story')}>Our story</button>
          <button onClick={() => scrollTo('gallery')}>Memories</button>
          <button onClick={() => scrollTo('moments')}>The moments</button>
          <button className="nav-heart" onClick={() => scrollTo('message')}><Heart size={15} /> With love</button>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-content">
            <div className="eyebrow"><span /> A PRIVATE COLLECTION OF MEMORIES <span /></div>
            <div className="hero-logo">
              <span className="arabic-logo">لَحْظَة</span>
              <span className="logo-rule"><i /> L A 7 D H A <i /></span>
            </div>
            <p className="hero-kicker">Some moments deserve to live forever.</p>
            <h1>Every picture tells<br /><em>a piece of our story.</em></h1>
            <p className="hero-copy">A little universe made just for you — filled with the people, places and moments that mean the most.</p>
            <button className="gold-button" onClick={() => scrollTo('gallery')}>Explore our memories <ArrowDown size={16} /></button>
          </div>
          <div className="hero-bottom"><span>MADE OF MOMENTS</span><span className="hero-heart">♡</span><span>KEPT FOREVER</span></div>
        </section>

        <section className="intro section-wrap" id="story">
          <div className="section-label"><span>01</span> THE STORY</div>
          <div className="intro-grid">
            <div>
              <p className="overline">A PLACE TO COME BACK TO</p>
              <h2>Because the best<br />things are <em>remembered.</em></h2>
            </div>
            <div className="intro-text">
              <p>This little space holds the moments that made us smile, the days we wish could last a little longer, and the memories we never want to lose.</p>
              <p className="signature">With love, always <span>♡</span></p>
            </div>
          </div>
          <div className="thin-line" />
        </section>

        <section className="gallery-section section-wrap" id="gallery">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>02</span> THE GALLERY</div>
              <h2>Little pieces of <em>forever.</em></h2>
              <p className="muted">A collection of moments, saved in one place.</p>
            </div>
            <div className="gallery-count">01 — 06 <span>MEMORIES</span></div>
          </div>
          <div className="photo-grid" ref={photoTrackRef} onScroll={updateCurrentSlide}>
            {galleryPhotos.map((photo, i) => (
              <button className={`photo-slot photo-slide slot-${i + 1}${photo.src ? ' has-image' : ''}${currentSlide === i ? ' is-active' : ''}${Math.abs(currentSlide - i) === 1 ? ' is-neighbor' : ' is-distant'}`} key={i} onClick={() => setActivePhoto(i)}>
                {photo.src ? (
                  <img className="memory-image" src={photo.src} alt={photo.alt} />
                ) : (
                  <>
                    <span className="slot-icon"><Camera size={21} /></span>
                    <span className="slot-title">Memory {String(i + 1).padStart(2, '0')}</span>
                    <span className="slot-hint">Your photo goes here</span>
                    <span className="slot-plus">+</span>
                  </>
                )}
              </button>
            ))}
          </div>
          <div className="photo-swiper-controls" aria-label="Gallery navigation">
            <button type="button" onClick={() => goToPhoto((currentSlide + galleryPhotos.length - 1) % galleryPhotos.length)} aria-label="Previous photo">
              <ChevronLeft size={17} />
            </button>
            <div className="photo-swiper-dots">
              {galleryPhotos.map((_, i) => (
                <button type="button" key={i} className={currentSlide === i ? 'active' : ''} onClick={() => goToPhoto(i)} aria-label={`Go to photo ${i + 1}`} aria-current={currentSlide === i ? 'true' : undefined} />
              ))}
            </div>
            <button type="button" onClick={() => goToPhoto((currentSlide + 1) % galleryPhotos.length)} aria-label="Next photo">
              <ChevronRight size={17} />
            </button>
          </div>
        </section>

        <section className="moments-section" id="moments">
          <div className="section-wrap">
            <div className="section-label"><span>03</span> OUR TIMELINE</div>
            <div className="timeline-heading">
              <h2>And then, there<br />were <em>these moments.</em></h2>
              <p>Every chapter has a date.<br />Every date has a feeling.</p>
            </div>
            <div className="timeline">
              {memories.map((m, i) => (
                <article className="timeline-item" key={m.date}>
                  <div className="timeline-marker"><span /></div>
                  <div className="timeline-date"><CalendarDays size={13} /> {m.date}</div>
                  <div className="timeline-card">
                    <div className={`timeline-placeholder${m.src ? ' has-image' : ''}`}>
                      {m.src ? <img className="memory-image" src={m.src} alt={m.alt} /> : <><Star size={22} /><span>PHOTO / MOMENT {i + 1}</span></>}
                    </div>
                    <div className="timeline-copy"><h3>{m.title}</h3><p>{m.note}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="video-section section-wrap">
          <div className="video-card">
            <div className="video-art">
              <video className="memory-video" src="/videos/first_vid.mp4" autoPlay loop muted playsInline controls aria-label="La7dha video memory" />
            </div>
            <div className="video-copy">
              <div className="section-label"><span>04</span> MORE THAN PHOTOS</div>
              <h2>Some memories<br />are better <em>in motion.</em></h2>
              <p className="muted">A video, a laugh, a voice you never want to forget. Leave a space here for a special video.</p>
              <div className={`music-player${musicOn ? ' is-playing' : ''}`}>
                <audio
                  ref={musicRef}
                  src="/songs/song1.mp3"
                  preload="metadata"
                  onPlay={() => { setMusicOn(true); setMusicError(''); }}
                  onPause={() => setMusicOn(false)}
                  onError={() => setMusicError('The music file could not be loaded.')}
                />
                <div className="music-player-art" aria-hidden="true">
                  <div className="music-disc"><Music2 size={25} /></div>
                  <div className="music-equalizer"><i /><i /><i /><i /><i /></div>
                </div>
                <div className="music-player-copy">
                  <span className="music-overline">A LITTLE MUSIC MOMENT</span>
                  <strong>A song for this moment</strong>
                  <span>Press play and keep this close.</span>
                </div>
                <button className="music-toggle" type="button" onClick={toggleMusic} aria-label={musicOn ? 'Pause music' : 'Play music'} aria-pressed={musicOn}>
                  {musicOn ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" />}
                </button>
              </div>
              {musicError && <p className="music-error" role="alert">{musicError}</p>}
            </div>
          </div>
        </section>

        <section className="message-section" id="message">
          <div className="message-stars">✦　·　✧　·　✦</div>
          <div className="section-label centered"><span>05</span> A LITTLE MESSAGE</div>
          <div className="quote-mark">“</div>
          <h2>Some people make<br />ordinary moments <em>magical.</em></h2>
          <div className="message-placeholder">YOUR PERSONAL MESSAGE GOES HERE</div>
          <p className="signature large">Forever starts with a moment. <span>♡</span></p>
          <div className="message-stars bottom-stars">✧　·　✦　·　✧</div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">لَحْظَة</span>
          <span className="brand-latin">L A 7 D H A</span>
        </a>
        <p>More than a gift. A moment, kept forever.</p>
        <div className="footer-socials" aria-label="Social media links">
          <a href="https://www.facebook.com/la7dha03/" target="_blank" rel="noopener noreferrer" aria-label="La7dha on Facebook">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="currentColor" d="M13.5 22v-8h2.8l.5-3h-3.3V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3-.1-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3h2.8v8h3.4Z" />
            </svg>
          </a>
          <a href="https://www.instagram.com/la7dha/" target="_blank" rel="noopener noreferrer" aria-label="La7dha on Instagram">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
        <div className="footer-line" />
        <span className="copyright">MADE WITH 7OBB BY LA7DHA · TUNISIA</span>
      </footer>

      {activePhoto !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActivePhoto(null)}>
          <button className="lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Close"><X /></button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            {galleryPhotos[activePhoto].src ? (
              <img className="lightbox-image" src={galleryPhotos[activePhoto].src} alt={galleryPhotos[activePhoto].alt} />
            ) : <Camera size={28} />}
            <h3>Memory {String(activePhoto + 1).padStart(2, '0')}</h3>
            {!galleryPhotos[activePhoto].src && <p>This is a placeholder for your photo.</p>}
            <button className="gold-button" onClick={() => setActivePhoto(null)}>Close <X size={14} /></button>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
