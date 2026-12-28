import React, { useState, useEffect, useRef } from 'react';
import { createMusic } from './music';

// ==========================================================================
// WEDDING DETAILS — edit everything about the invitation here.
// ==========================================================================
const WEDDING = {
    groom: 'Joshua',
    bride: 'Grace',
    groomFull: 'Joshua Mathew',
    brideFull: 'Grace Samuel',
    // Local time of the ceremony (used by the countdown)
    ceremonyDate: new Date('February 15, 2027 10:00:00'),
    dateLabel: 'February 15, 2027',
    churchName: 'Church of the Holy Trinity',
    churchCity: 'Madurai, Tamil Nadu',
    receptionName: 'Rosewood Gardens Banquet Hall',
    receptionCity: 'Madurai, Tamil Nadu',
    churchMap: 'https://maps.google.com/?q=Church+of+the+Holy+Trinity+Madurai',
    receptionMap: 'https://maps.google.com/?q=Rosewood+Gardens+Banquet+Hall+Madurai',
    groomParents: 'Mr. Thomas Mathew & Mrs. Mary Mathew',
    brideParents: 'Mr. George Samuel & Mrs. Elizabeth Samuel',
    // Optional photos: put files in /public and set paths such as '/groom.jpg'
    groomPhoto: null,
    bridePhoto: null,
    galleryPhotos: [], // e.g. [{ src: '/photo1.jpg', caption: 'Our engagement' }]
};

// --- Decorative SVG: Cross ---
function Cross({ className = '', style = {} }) {
    return (
        <svg
            className={`cross-svg ${className}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ width: '1em', height: '1em', display: 'inline-block', verticalAlign: 'middle', ...style }}
        >
            <path d="M10 2h4v6h6v4h-6v10h-4V12H4V8h6z" fill="currentColor" fillOpacity="0.15" />
            <path d="M12 5v14M8 10h8" strokeWidth="0.8" />
        </svg>
    );
}

// --- Decorative SVG: Interlocked wedding rings ---
function Rings({ className = '', style = {} }) {
    return (
        <svg
            className={`rings-svg ${className}`}
            viewBox="0 0 48 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            style={{ width: '1.5em', height: '1em', display: 'inline-block', verticalAlign: 'middle', ...style }}
        >
            <circle cx="17" cy="18" r="11" />
            <circle cx="31" cy="18" r="11" />
            <path d="M31 4l3 3-3 3-3-3z" fill="currentColor" fillOpacity="0.5" />
        </svg>
    );
}

// --- Decorative SVG: Dove (symbol of peace) ---
function Dove({ size = 60, color = '#FFF8E7', flipped = false, style = {} }) {
    return (
        <svg
            viewBox="0 0 100 60"
            fill="none"
            aria-hidden="true"
            style={{ width: size, height: size * 0.6, transform: flipped ? 'scaleX(-1)' : 'none', ...style }}
        >
            <path d="M8 34 C20 30 28 26 36 18 C34 28 40 32 50 32 C60 32 68 26 76 24 C84 22 92 26 96 32 C88 32 84 36 78 42 C70 50 58 54 46 52 C34 50 24 44 8 34 Z" fill={color} fillOpacity="0.92" />
            <path d="M40 30 C34 14 42 4 58 2 C54 12 56 22 64 28 Z" fill={color} fillOpacity="0.75" />
            <path d="M44 50 C40 56 34 58 28 58 C34 54 38 50 40 46 Z" fill={color} fillOpacity="0.8" />
            <circle cx="88" cy="29" r="1.3" fill="#0f2442" />
            <path d="M96 32 L100 31" stroke="#C8860A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

// --- Church window / gothic arch scene for the hero ---
function ChurchScene() {
    return (
        <svg className="church-scene" viewBox="0 0 800 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="glassGold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.35" />
                </linearGradient>
                <radialGradient id="glow" cx="50%" cy="40%" r="50%">
                    <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#FFE9A8" stopOpacity="0" />
                </radialGradient>
            </defs>
            <circle cx="400" cy="330" r="330" fill="url(#glow)" />
            {/* Outer gothic arch */}
            <path d="M150 900 V380 C150 200 290 110 400 40 C510 110 650 200 650 380 V900" stroke="#D4AF37" strokeWidth="3" strokeOpacity="0.8" />
            <path d="M185 900 V390 C185 230 305 150 400 85 C495 150 615 230 615 390 V900" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.5" />
            {/* Tall stained-glass window */}
            <path d="M300 900 V430 C300 330 350 280 400 230 C450 280 500 330 500 430 V900 Z" fill="url(#glassGold)" fillOpacity="0.28" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.8" />
                        {/* Rose window */}
            <circle cx="400" cy="170" r="48" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.85" fill="rgba(255,233,168,0.12)" />
            <circle cx="400" cy="170" r="18" stroke="#D4AF37" strokeWidth="1.4" strokeOpacity="0.7" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
                <path key={a} d="M400 170 L400 122" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.55" transform={`rotate(${a} 400 170)`} />
            ))}
            {/* Cross at the apex */}
            <path d="M400 40 V6 M386 20 H414" stroke="#FFE9A8" strokeWidth="3" strokeLinecap="round" />
            {/* Side lancet windows */}
            <path d="M200 900 V560 C200 500 225 470 235 450 C245 470 270 500 270 560 V900" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.5" />
            <path d="M530 900 V560 C530 500 555 470 565 450 C575 470 600 500 600 560 V900" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.5" />
            {/* Candles */}
            {[250, 290, 510, 550].map((x, i) => {
                const lift = (i % 2) * 20;
                return (
                    <g key={x}>
                        <rect x={x - 5} y={820 - lift} width="10" height={80 + lift} fill="#FFF8E7" fillOpacity="0.85" />
                        <path d={`M${x} ${796 - lift} C${x - 6} ${808 - lift} ${x - 3} ${818 - lift} ${x} ${818 - lift} C${x + 3} ${818 - lift} ${x + 6} ${808 - lift} ${x} ${796 - lift}Z`} fill="#FFD76A" />
                    </g>
                );
            })}
        </svg>
    );
}

// --- Butterfly SVG Component ---
function Butterfly({ size = 40, color = '#C8860A', opacity = 0.85, flipped = false, style = {} }) {
    return (
        <svg
            viewBox="0 0 100 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
                width: size,
                height: size * 0.6,
                transform: flipped ? 'scaleX(-1)' : 'none',
                filter: `drop-shadow(0 2px 6px ${color}55)`,
                ...style
            }}
        >
            <path d="M50 30 C40 10 10 5 5 20 C0 35 20 45 50 30Z" fill={color} opacity={opacity} />
            <path d="M50 30 C35 32 15 48 18 55 C21 62 40 55 50 30Z" fill={color} opacity={opacity * 0.75} />
            <path d="M50 30 C60 10 90 5 95 20 C100 35 80 45 50 30Z" fill={color} opacity={opacity} />
            <path d="M50 30 C65 32 85 48 82 55 C79 62 60 55 50 30Z" fill={color} opacity={opacity * 0.75} />
            <ellipse cx="50" cy="30" rx="2.5" ry="10" fill="#0b1c33" opacity="0.9" />
            <path d="M49 22 C45 12 42 8 40 5" stroke="#0b1c33" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
            <path d="M51 22 C55 12 58 8 60 5" stroke="#0b1c33" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
            <circle cx="40" cy="5" r="1.5" fill="#0b1c33" opacity="0.7" />
            <circle cx="60" cy="5" r="1.5" fill="#0b1c33" opacity="0.7" />
            <circle cx="30" cy="20" r="4" fill="rgba(255,248,220,0.3)" />
            <circle cx="70" cy="20" r="4" fill="rgba(255,248,220,0.3)" />
        </svg>
    );
}

// --- Section header helper ---
function SectionHeader({ badge, title }) {
    return (
        <div className="section-header">
            <span className="section-badge">{badge}</span>
            <h2 className="section-title">{title}</h2>
            <div className="header-divider">
                <span className="divider-line"></span>
                <Rings className="divider-heart" style={{ color: 'var(--clr-gold-primary)' }} />
                <span className="divider-line"></span>
            </div>
        </div>
    );
}

// --- Couple portrait (photo if provided, otherwise an elegant monogram) ---
function Portrait({ photo, name, role }) {
    return (
        <div className="couple-image-wrapper">
            {photo ? (
                <img src={photo} alt={name} className="couple-photo" />
            ) : (
                <div className="couple-photo couple-monogram">
                    <span className="monogram-letter">{name[0]}</span>
                    <Cross style={{ fontSize: '2rem', marginTop: '10px', color: 'var(--clr-gold-primary)' }} />
                </div>
            )}
            <div className="couple-role-tag">{role}</div>
        </div>
    );
}

// --- Event card ---
function EventCard({ icon, title, badge, badgeStyle, date, time, venue, address, notes, mapUrl }) {
    return (
        <div className="event-card glass-card card-hover-effect" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="event-icon-box" style={{ background: 'var(--clr-gold-bg)', border: '1px solid var(--clr-gold-primary)' }}>
                <i className={`fa-solid ${icon}`} style={{ color: 'var(--clr-gold-dark)' }}></i>
            </div>
            <h3 className="event-type" style={{ fontFamily: 'var(--font-serif)', color: 'var(--clr-maroon-deep)' }}>{title}</h3>
            <div className="event-badge" style={badgeStyle}>{badge}</div>

            <div className="event-time-details">
                <p className="event-date"><i className="fa-regular fa-calendar" style={{ color: 'var(--clr-gold-dark)' }}></i> {date}</p>
                <p className="event-time"><i className="fa-regular fa-clock" style={{ color: 'var(--clr-gold-dark)' }}></i> {time}</p>
            </div>

            <div className="event-location-details">
                <h4 className="venue-name" style={{ fontFamily: 'var(--font-serif)' }}>{venue}</h4>
                <p className="venue-address">{address}</p>
            </div>

            <p className="event-notes" style={{ flexGrow: 1 }}>{notes}</p>

            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-gold" style={{ marginTop: 'auto' }}>
                <i className="fa-solid fa-map-location-dot"></i>
                <span>View on Google Maps</span>
            </a>
        </div>
    );
}

function App() {
    const [isEntered, setIsEntered] = useState(false);
    const [opening, setOpening] = useState(false);
    const [revealing, setRevealing] = useState(false);
    const [dust, setDust] = useState([]);
    const [tickKey, setTickKey] = useState(0);
    const [particles, setParticles] = useState([]);
    const [butterflies, setButterflies] = useState([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [activeStory, setActiveStory] = useState(0); // 0 = none, 1, 2, 3
    const [guestName, setGuestName] = useState('');
    const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00', isExpired: false });

    const musicRef = useRef(null);

    // --- Preloader petals & butterflies ---
    useEffect(() => {
        const particleList = [];
        for (let i = 0; i < 20; i++) {
            particleList.push({
                id: i,
                size: Math.random() * 20 + 8,
                left: Math.random() * 100,
                delay: Math.random() * 5,
                duration: Math.random() * 5 + 5,
                type: i % 3 === 0 ? 'white' : (i % 3 === 1 ? 'rose' : 'sparkle')
            });
        }
        setParticles(particleList);
        setDust(Array.from({ length: 28 }, (_, i) => ({
            id: i,
            size: Math.random() * 7 + 3,
            left: Math.random() * 100,
            delay: Math.random() * 14,
            duration: 12 + Math.random() * 14,
            sway: (Math.random() - 0.5) * 160,
        })));

        const butterflyColors = ['#8FB8DE', '#C9D8B6', '#E8D9A8', '#B8C9E6'];
        setButterflies(butterflyColors.map((color, i) => ({
            id: i,
            size: Math.random() * 18 + 18,
            left: 15 + i * 22,
            top: 20 + (i % 2) * 40,
            delay: i * 5 + Math.random() * 3,
            duration: 18 + Math.random() * 8,
            flapDuration: 0.35 + Math.random() * 0.25,
            color,
            opacity: 0.3 + Math.random() * 0.15,
            flipped: i % 2 === 0,
            driftX: (Math.random() - 0.5) * 80,
            pathIndex: i % 3,
        })));
    }, []);

    useEffect(() => () => musicRef.current && musicRef.current.dispose(), []);

    // --- Guest name from URL (?name=, ?to=, ?guest= or /Name) ---
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        let name = params.get('name') || params.get('to') || params.get('guest');

        if (!name) {
            const pathName = decodeURIComponent(window.location.pathname.replace(/^\/|\/$/g, '')).trim();
            if (pathName && pathName !== 'index.html' && !pathName.includes('.') && !pathName.includes('assets')) {
                name = pathName;
            }
        }
        if (name) setGuestName(name);
    }, []);

    // --- Scroll effects: hero story overlays, parallax and depth ---
    useEffect(() => {
        if (!isEntered) return;
        let ticking = false;

        const performScrollCalculations = () => {
            const heroSection = document.getElementById('hero-scroll-section');
            if (heroSection) {
                const totalScrollable = heroSection.scrollHeight - window.innerHeight;
                if (totalScrollable > 0) {
                    const f = Math.min(1, Math.max(0, window.scrollY / totalScrollable));
                    document.documentElement.style.setProperty('--hero-p', f.toFixed(4));
                    if (f >= 0.02 && f <= 0.3) setActiveStory(1);
                    else if (f >= 0.36 && f <= 0.66) setActiveStory(2);
                    else if (f >= 0.72 && f <= 0.98) setActiveStory(3);
                    else setActiveStory(0);
                }
            }

            const docH = document.documentElement.scrollHeight - window.innerHeight;
            document.documentElement.style.setProperty('--page-p', docH > 0 ? (window.scrollY / docH).toFixed(4) : 0);

            document.querySelectorAll('.parallax-layer').forEach(el => {
                const speed = parseFloat(el.getAttribute('data-speed')) || 0.15;
                const rect = el.getBoundingClientRect();
                const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
                const adjustedSpeed = window.innerWidth <= 768 ? speed * 0.3 : speed;
                el.style.transform = `translate3d(0, ${centerOffset * adjustedSpeed}px, 0)`;
            });

            document.querySelectorAll('.depth-section').forEach(el => {
                if (window.innerWidth <= 768) {
                    el.style.transform = 'none';
                    return;
                }
                const rect = el.getBoundingClientRect();
                const viewportCenter = window.innerHeight / 2;
                const offset = (rect.top + rect.height / 2 - viewportCenter) / viewportCenter;
                el.style.transform = `perspective(1200px) rotateX(${offset * 2.5}deg) translateZ(${Math.abs(offset) * -15}px)`;
            });
        };

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    performScrollCalculations();
                    ticking = false;
                });
                ticking = true;
            }
        };

        performScrollCalculations();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isEntered]);

    // --- Countdown ---
    useEffect(() => {
        if (!isEntered) return;
        const targetDate = WEDDING.ceremonyDate.getTime();
        let countdownInterval;

        const updateTime = () => {
            const distance = targetDate - Date.now();
            if (distance < 0) {
                setTimeLeft(prev => ({ ...prev, isExpired: true }));
                clearInterval(countdownInterval);
                return;
            }
            setTickKey(k => k + 1);
            setTimeLeft({
                days: String(Math.floor(distance / 86400000)).padStart(2, '0'),
                hours: String(Math.floor((distance % 86400000) / 3600000)).padStart(2, '0'),
                minutes: String(Math.floor((distance % 3600000) / 60000)).padStart(2, '0'),
                seconds: String(Math.floor((distance % 60000) / 1000)).padStart(2, '0'),
                isExpired: false
            });
        };

        updateTime();
        countdownInterval = setInterval(updateTime, 1000);
        return () => clearInterval(countdownInterval);
    }, [isEntered]);

    // --- Scroll reveal ---
    useEffect(() => {
        if (!isEntered) return;
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, { root: null, threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal-section').forEach(s => observer.observe(s));
        return () => observer.disconnect();
    }, [isEntered]);

    // --- 3D tilt on couple cards ---
    useEffect(() => {
        if (!isEntered) return;
        const cards = document.querySelectorAll('.couple-card');

        const handleMouseMove = (e) => {
            const card = e.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateZ(10px)`;
        };
        const handleMouseLeave = (e) => {
            e.currentTarget.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
        };

        cards.forEach(card => {
            card.addEventListener('mousemove', handleMouseMove);
            card.addEventListener('mouseleave', handleMouseLeave);
        });
        return () => cards.forEach(card => {
            card.removeEventListener('mousemove', handleMouseMove);
            card.removeEventListener('mouseleave', handleMouseLeave);
        });
    }, [isEntered]);

    const handleEnterInvitation = () => {
        if (opening) return;
        setOpening(true);
        setTimeout(() => {
            setIsEntered(true);
            setRevealing(true);
            window.scrollTo(0, 0);
            setTimeout(() => setRevealing(false), 1600);
        }, 1700);
        if (!musicRef.current) musicRef.current = createMusic();
        musicRef.current.play()
            .then(() => setIsPlaying(true))
            .catch(err => console.log('Music could not start.', err));
    };

    const toggleMusic = () => {
        if (!musicRef.current) return;
        if (isPlaying) {
            musicRef.current.pause();
            setIsPlaying(false);
        } else {
            musicRef.current.play()
                .then(() => setIsPlaying(true))
                .catch(err => console.error('Error playing music:', err));
        }
    };

    const petalBackground = (type) =>
        type === 'white' ? 'radial-gradient(circle, #FFFFFF 0%, #EADCC0 100%)'
            : type === 'rose' ? 'radial-gradient(circle, #BFD7EA 0%, #6F9BC4 100%)'
                : 'radial-gradient(circle, #FFF8E7 0%, rgba(212, 175, 55, 0) 70%)';

    const nameHeading = { fontFamily: 'var(--font-serif)', color: 'var(--clr-maroon-deep)' };

    return (
        <>
            {/* Preloader / Welcome */}
            {(!isEntered || revealing) && (
                <div id="preloader" className={`preloader-container ${opening ? 'opening' : ''} ${revealing ? 'revealing' : ''}`} onClick={guestName ? handleEnterInvitation : undefined} style={{ cursor: guestName ? 'pointer' : 'default', background: 'radial-gradient(ellipse at 50% 30%, #1f3d63 0%, #0f2442 55%, #07111f 100%)' }}>
                    <div className="door left"><Cross style={{ fontSize: '4rem', color: 'var(--clr-gold-primary)', opacity: 0.7, marginRight: '-2rem' }} /></div>
                    <div className="door right"><Cross style={{ fontSize: '4rem', color: 'var(--clr-gold-primary)', opacity: 0.7, marginLeft: '-2rem' }} /></div>
                    <div style={{ position: 'absolute', inset: 0, zIndex: 1, opacity: 0.35 }}>
                        <ChurchScene />
                    </div>

                    <div style={{ position: 'absolute', width: '100%', height: '100%', zIndex: 3, overflow: 'hidden', pointerEvents: 'none' }}>
                        {particles.map(p => (
                            <div
                                key={p.id}
                                className="preloader-particle"
                                style={{
                                    width: p.size,
                                    height: p.size,
                                    left: `${p.left}%`,
                                    animationDelay: `${p.delay}s`,
                                    animationDuration: `${p.duration}s`,
                                    background: petalBackground(p.type),
                                    borderRadius: p.type === 'sparkle' ? '50%' : '50% 0 50% 50%',
                                    boxShadow: p.type === 'sparkle' ? '0 0 6px #D4AF37' : 'none'
                                }}
                            />
                        ))}
                    </div>

                    <div className="preloader-glass" style={{ zIndex: 4, position: 'relative', maxWidth: '520px', width: '92%' }}>
                        <div style={{ marginBottom: '8px', color: 'var(--clr-gold-primary)', fontSize: '3.2rem' }}>
                            <Cross />
                        </div>

                        {guestName ? (
                            <div className="personalized-preloader">
                                <h2 className="guest-dear font-serif" style={{ fontFamily: 'var(--font-serif)', color: 'var(--clr-gold-light)', fontSize: '1.4rem' }}>Dear</h2>
                                <h1 className="guest-name-title" style={{ fontFamily: 'var(--font-heading)', color: 'var(--clr-gold-primary)', margin: '10px 0', fontSize: '2.4rem', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{guestName}</h1>
                                <div style={{ color: 'var(--clr-gold-light)', margin: '6px 0 4px' }}><Rings /></div>
                                <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--clr-gold-light)', margin: '14px 0 22px' }}>
                                    You are warmly invited to the wedding of {WEDDING.groom} &amp; {WEDDING.bride}
                                </p>
                                <button
                                    className="enter-btn btn-gold"
                                    onClick={(e) => { e.stopPropagation(); handleEnterInvitation(); }}
                                    style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: '0', margin: '0 auto', display: 'block' }}
                                >
                                    <span className="tap-to-open" style={{ fontFamily: 'var(--font-heading)', letterSpacing: '2px', color: 'var(--clr-gold-light)', fontSize: '1rem', textTransform: 'uppercase' }}>✦ &nbsp; tap to open &nbsp; ✦</span>
                                </button>
                            </div>
                        ) : (
                            <>
                                <h1 className="preloader-title" style={{ fontFamily: 'var(--font-script)', color: 'var(--clr-maroon-deep)', margin: '10px 0 2px', fontWeight: 'normal', lineHeight: 1.2 }}>{WEDDING.groom} &amp; {WEDDING.bride}</h1>
                                <p className="preloader-subtitle" style={{ fontFamily: 'var(--font-body)', color: 'var(--clr-gold-dark)', letterSpacing: '5px', textTransform: 'uppercase', margin: '0' }}>Holy Matrimony</p>

                                <div className="preloader-divider">✦</div>

                                <button
                                    id="enter-btn"
                                    className="enter-btn btn-gold"
                                    onClick={handleEnterInvitation}
                                    style={{ padding: '14px 40px', borderRadius: '30px', fontWeight: '600', fontSize: '0.85rem', letterSpacing: '2.5px', color: 'var(--clr-maroon-deep)', width: '100%' }}
                                >
                                    <span>Open Invitation</span>
                                    <i className="fa-solid fa-chevron-right btn-arrow" style={{ marginLeft: '10px' }}></i>
                                </button>
                                <p className="enter-hint" style={{ fontSize: '0.78rem', color: 'var(--clr-maroon-accent)', marginTop: '12px', fontStyle: 'italic', opacity: 0.8 }}>
                                    Tap to unveil your invitation.
                                </p>
                            </>
                        )}
                    </div>
                </div>
            )}


            {isEntered && (
                <button
                    onClick={toggleMusic}
                    className="music-toggle-btn"
                    aria-label="Toggle Background Music"
                    style={{
                        position: 'fixed', bottom: '25px', right: '25px', width: '50px', height: '50px', borderRadius: '50%',
                        background: 'var(--clr-maroon-deep)', border: '2px solid var(--clr-gold-primary)', color: 'var(--clr-gold-light)',
                        zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                        boxShadow: 'var(--shadow-gold)', transition: 'var(--transition-smooth)'
                    }}
                >
                    <i className={`fa-solid ${isPlaying ? 'fa-music fa-spin' : 'fa-volume-xmark'}`} style={{ animationDuration: '4s' }}></i>
                </button>
            )}

            {/* Main Content */}
            <div id="main-content" className={`app-container ${!isEntered ? 'hidden' : ''}`}>

                <div className="scroll-progress" aria-hidden="true"></div>
                <div className="dust-layer" aria-hidden="true">
                    {dust.map(d => (
                        <span key={d.id} className="dust" style={{ width: d.size, height: d.size, left: `${d.left}%`, animationDelay: `${d.delay}s`, animationDuration: `${d.duration}s`, '--sway': `${d.sway}px` }} />
                    ))}
                </div>

                {/* Butterfly layer */}
                <div className="butterfly-layer" aria-hidden="true">
                    {butterflies.map(b => (
                        <div
                            key={b.id}
                            className={`butterfly-wrapper butterfly-path-${b.pathIndex}`}
                            style={{ left: `${b.left}%`, top: `${b.top}%`, animationDuration: `${b.duration}s`, animationDelay: `${b.delay}s`, '--drift-x': `${b.driftX}px` }}
                        >
                            <div className="butterfly-flap" style={{ animationDuration: `${b.flapDuration}s` }}>
                                <Butterfly size={b.size} color={b.color} opacity={b.opacity} flipped={b.flipped} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Hero — scroll-driven story */}
                <section id="hero-scroll-section" className="hero-scroll-section" style={{ height: '400vh', position: 'relative' }}>
                    <div className="canvas-sticky-wrapper" style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div className="hero-scene">
                            <div className="hero-layer hero-stars">
                                {Array.from({ length: 40 }, (_, i) => (
                                    <span key={i} className="hero-star" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 55}%`, animationDelay: `${(i % 7) * 0.45}s`, width: 2 + (i % 3), height: 2 + (i % 3) }} />
                                ))}
                            </div>
                            <div className="hero-layer hero-rays"></div>
                            <div className="hero-layer hero-church-wrap"><ChurchScene /></div>
                            <div className="hero-layer hero-clouds-front">
                                <span className="hero-cloud" style={{ top: '58%', animationDuration: '70s' }}></span>
                                <span className="hero-cloud" style={{ top: '70%', animationDuration: '95s', animationDelay: '-30s', height: 120 }}></span>
                                <span className="hero-cloud" style={{ top: '82%', animationDuration: '80s', animationDelay: '-55s' }}></span>
                            </div>
                            <div className="hero-layer hero-doves">
                                <div className="dove-fly" style={{ top: '14%', left: '8%' }}><Dove size={76} /></div>
                                <div className="dove-fly" style={{ top: '26%', right: '10%', animationDelay: '-3s' }}><Dove size={54} flipped /></div>
                                <div className="dove-fly" style={{ top: '40%', left: '22%', animationDelay: '-5s' }}><Dove size={38} /></div>
                            </div>
                            <div className="hero-layer hero-vignette-bottom"></div>
                        </div>

                        <div className={`story-overlay ${activeStory === 1 ? 'active' : ''}`}>
                            <span className="story-meta">Together with their families</span>
                            <div className="story-heading large-title">{WEDDING.groom}</div>
                            <div className="story-ampersand">&amp;</div>
                            <div className="story-heading large-title">{WEDDING.bride}</div>
                        </div>

                        <div className={`story-overlay ${activeStory === 2 ? 'active' : ''}`}>
                            <span className="story-meta">request the honour of your presence at their</span>
                            <div className="story-heading">Holy Matrimony</div>
                            <p className="story-body">{WEDDING.dateLabel} &nbsp;&bull;&nbsp; 10:00 AM</p>
                        </div>

                        <div className={`story-overlay ${activeStory === 3 ? 'active' : ''}`}>
                            <span className="story-meta">{WEDDING.churchName}</span>
                            <div className="story-heading">{WEDDING.churchCity}</div>
                            <p className="story-body">&ldquo;What God has joined together, let no one separate.&rdquo;<br />Mark 10:9</p>
                        </div>

                        {activeStory === 0 && <div className="hero-scroll-hint">Scroll</div>}
                    </div>
                </section>

                {/* Scripture */}
                <section id="scripture-verse-section" className="scripture-verse-section reveal-section depth-section" style={{ padding: '80px 0 40px 0' }}>
                    <div className="container">
                        <div className="scripture-card" style={{ background: '#1f3d63', border: '2px solid var(--clr-gold-primary)', boxShadow: 'var(--shadow-gold)' }}>
                            <div className="scripture-content">
                                <div style={{ color: 'var(--clr-gold-primary)', fontSize: '2.6rem', marginBottom: '14px' }}><Cross /></div>
                                <div className="scripture-text" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--clr-gold-primary)', marginBottom: '20px' }}>
                                    &ldquo;Love is patient, love is kind.<br />
                                    It always protects, always trusts, always hopes, always perseveres.<br />
                                    Love never fails.&rdquo;
                                </div>
                                <div className="scripture-ref" style={{ fontFamily: 'var(--font-serif)', color: 'var(--clr-gold-light)' }}>1 Corinthians 13:4, 7–8</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* The Couple */}
                <section id="love-story-section" className="love-story-section reveal-section depth-section ornament-pattern-bg-light" style={{ padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
                    <div className="parallax-layer" data-speed="0.2" style={{ position: 'absolute', top: '-10%', left: '-5%', opacity: 0.08, zIndex: 0 }}>
                        <Rings style={{ fontSize: '30rem', color: 'var(--clr-gold-primary)' }} />
                    </div>
                    <div className="parallax-layer" data-speed="-0.15" style={{ position: 'absolute', bottom: '10%', right: '-5%', opacity: 0.08, zIndex: 0 }}>
                        <Cross style={{ fontSize: '25rem', color: 'var(--clr-gold-primary)' }} />
                    </div>
                    <div className="section-petals" aria-hidden="true">
                        {[
                            { left: '8%', top: '70%', size: 10, color: '#BFD7EA', delay: 0, dur: 9 },
                            { left: '20%', top: '80%', size: 8, color: '#FFFFFF', delay: 2, dur: 11 },
                            { left: '35%', top: '90%', size: 12, color: '#BFD7EA', delay: 1, dur: 8 },
                            { left: '55%', top: '75%', size: 9, color: '#FFFFFF', delay: 3.5, dur: 12 },
                            { left: '72%', top: '85%', size: 11, color: '#BFD7EA', delay: 0.8, dur: 10 },
                            { left: '88%', top: '60%', size: 8, color: '#FFFFFF', delay: 2.5, dur: 9 },
                            { left: '15%', top: '55%', size: 7, color: '#D4AF37', delay: 4, dur: 13 },
                            { left: '65%', top: '50%', size: 10, color: '#D4AF37', delay: 1.5, dur: 10 },
                        ].map((p, i) => (
                            <div key={i} className="petal" style={{ left: p.left, top: p.top, width: p.size, height: p.size, background: p.color, opacity: 0.6, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }} />
                        ))}
                    </div>
                    {[
                        { left: '5%', top: '20%', size: 6, delay: 0 },
                        { left: '92%', top: '15%', size: 5, delay: 1.2 },
                        { left: '50%', top: '5%', size: 7, delay: 0.6 },
                        { left: '18%', top: '45%', size: 4, delay: 2 },
                        { left: '80%', top: '60%', size: 6, delay: 1.8 },
                    ].map((s, i) => (
                        <div key={i} className="sparkle-dot" style={{ left: s.left, top: s.top, width: s.size, height: s.size, background: 'var(--clr-gold-primary)', animationDelay: `${s.delay}s` }} />
                    ))}
                    <div className="section-bg-ornament"></div>
                    <div className="container">
                        <SectionHeader badge="Two Hearts, One Faith" title="The Couple" />

                        <div className="couple-grid">
                            <div className="couple-card groom-card" id="groom-card">
                                <Portrait photo={WEDDING.groomPhoto} name={WEDDING.groom} role="The Groom" />
                                <div className="couple-details">
                                    <h3 className="couple-name" style={nameHeading}>{WEDDING.groomFull}</h3>
                                    <p className="couple-bio" style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem' }}>
                                        A kind-hearted man of faith who treasures family, fellowship and service. In {WEDDING.bride} he has found his closest friend, his greatest encouragement and a gift from God.
                                    </p>
                                    <p className="couple-bio" style={{ fontSize: '0.85rem', opacity: 0.8 }}>Son of {WEDDING.groomParents}</p>
                                </div>
                            </div>

                            <div className="couple-card bride-card" id="bride-card">
                                <Portrait photo={WEDDING.bridePhoto} name={WEDDING.bride} role="The Bride" />
                                <div className="couple-details">
                                    <h3 className="couple-name" style={nameHeading}>{WEDDING.brideFull}</h3>
                                    <p className="couple-bio" style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem' }}>
                                        A gentle and joyful soul whose grace, creativity and warm smile brighten every room. She is thankful to the Lord as she begins this lifelong journey of love with {WEDDING.groom}.
                                    </p>
                                    <p className="couple-bio" style={{ fontSize: '0.85rem', opacity: 0.8 }}>Daughter of {WEDDING.brideParents}</p>
                                </div>
                            </div>
                        </div>

                        <div className="story-narrative-grid" style={{ marginTop: '70px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                            {[
                                { icon: 'fa-people-group', title: 'How We Met', text: 'What began as a friendship in fellowship and prayer grew, by God’s grace, into a bond of love, trust and companionship.' },
                                { icon: 'fa-ring', title: 'The Proposal', text: 'Surrounded by the blessings of family and friends, we said yes to a lifetime together, with Christ at the centre of our home.' },
                                { icon: 'fa-church', title: 'Today', text: 'With thankful hearts, we invite you to witness our vows and celebrate the beginning of our new chapter.' },
                            ].map(card => (
                                <div key={card.title} className="story-narrative-card glass-card card-hover-effect" style={{ padding: '35px 25px', borderRadius: 'var(--border-radius-md)', border: '1px solid rgba(212, 175, 55, 0.3)', background: 'rgba(255, 248, 231, 0.65)' }}>
                                    <div style={{ fontSize: '1.6rem', color: 'var(--clr-gold-dark)', marginBottom: '10px' }}>
                                        <i className={`fa-solid ${card.icon}`}></i>
                                    </div>
                                    <h4 className="story-narrative-title" style={{ fontFamily: 'var(--font-serif)', color: 'var(--clr-maroon-deep)', fontSize: '1.35rem', marginBottom: '12px' }}>{card.title}</h4>
                                    <p style={{ fontSize: '0.92rem', color: 'var(--clr-dark-text)', lineHeight: '1.65', fontFamily: 'var(--font-body)' }}>{card.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Countdown */}
                <section id="countdown-section" className="countdown-section reveal-section" style={{ backgroundAttachment: 'fixed', backgroundImage: 'radial-gradient(ellipse at 50% 20%, #2f5b8a 0%, #1c3a63 60%, #0d1f38 100%)' }}>
                    <div className="countdown-glass-container" style={{ border: '2px solid var(--clr-gold-primary)', background: 'rgba(20, 48, 79, 0.55)', padding: '50px 30px' }}>
                        <span className="section-badge" style={{ color: 'var(--clr-gold-light)', display: 'block', marginBottom: '14px', letterSpacing: '4px' }}>Save The Date</span>
                        <h3 className="countdown-heading" style={{ fontSize: '2.8rem', marginBottom: '8px', fontWeight: '300', fontFamily: 'var(--font-heading)', color: 'var(--clr-gold-primary)' }}>{WEDDING.dateLabel}</h3>
                        <p className="countdown-description font-serif italic-text" style={{ color: 'var(--clr-gold-light)', fontSize: '1.2rem', marginBottom: '32px', opacity: 0.9 }}>
                            {WEDDING.churchName} &bull; {WEDDING.churchCity}
                        </p>

                        {!timeLeft.isExpired ? (
                            <div className="countdown-timer" id="wedding-countdown">
                                {[['days', 'Days'], ['hours', 'Hours'], ['minutes', 'Mins'], ['seconds', 'Secs']].map(([key, label], i) => (
                                    <React.Fragment key={key}>
                                        {i > 0 && <div className="countdown-divider" style={{ color: 'var(--clr-gold-primary)' }}>:</div>}
                                        <div className="countdown-box" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(212,175,55,0.2)' }}>
                                            <span id={key} key={key === 'seconds' ? `s${tickKey}` : key} className={`time-num ${key === 'seconds' ? 'tick' : ''}`} style={{ color: 'var(--clr-gold-light)' }}>{timeLeft[key]}</span>
                                            <span className="time-label" style={{ color: 'var(--clr-gold-bg)' }}>{label}</span>
                                        </div>
                                    </React.Fragment>
                                ))}
                            </div>
                        ) : (
                            <div className="countdown-timer">
                                <div className="time-num accent-text italic-text" style={{ fontSize: '2rem', width: '100%', letterSpacing: '1px', color: 'var(--clr-gold-light)', fontFamily: 'var(--font-serif)' }}>
                                    Today is our wedding day. Please keep us in your prayers!
                                </div>
                            </div>
                        )}

                        <div className="countdown-date-badge" style={{ marginTop: '30px', background: 'rgba(212,175,55,0.15)', color: 'var(--clr-gold-light)', border: '1px solid var(--clr-gold-primary)' }}>
                            <i className="fa-regular fa-calendar-check" style={{ marginRight: '8px' }}></i>
                            <span>Holy Matrimony &bull; {WEDDING.dateLabel}</span>
                        </div>
                    </div>
                </section>

                {/* Events */}
                <section id="details-section" className="details-section reveal-section ornament-pattern-bg-light" style={{ padding: '80px 0' }}>
                    <div className="container">
                        <SectionHeader badge="When & Where" title="Order of Celebrations" />

                        <div className="events-grid" style={{ marginTop: '40px', alignItems: 'stretch' }}>
                            <EventCard
                                icon="fa-utensils"
                                title="Rehearsal Dinner"
                                badge="Fellowship & Prayer"
                                badgeStyle={{ background: '#7D6B28', color: '#FFF', fontWeight: '600' }}
                                date="Sunday, February 14, 2027"
                                time="6:30 PM onwards"
                                venue={WEDDING.receptionName}
                                address={WEDDING.receptionCity}
                                notes="An intimate evening for the wedding party and close family to share a meal, offer prayers and rehearse the ceremony. Smart casual attire."
                                mapUrl={WEDDING.receptionMap}
                            />
                            <EventCard
                                icon="fa-church"
                                title="Holy Matrimony"
                                badge="Wedding Ceremony"
                                badgeStyle={{ background: 'var(--clr-gold-primary)', color: '#0b1c33', fontWeight: '600' }}
                                date="Monday, February 15, 2027"
                                time="10:00 AM - 12:00 PM"
                                venue={WEDDING.churchName}
                                address={WEDDING.churchCity}
                                notes="Join us in worship as we exchange our vows and rings before God and our loved ones, followed by the blessing of the marriage. Kindly be seated by 9:45 AM. Formal attire."
                                mapUrl={WEDDING.churchMap}
                            />
                            <EventCard
                                icon="fa-champagne-glasses"
                                title="Wedding Reception"
                                badge="Dinner & Celebration"
                                badgeStyle={{ background: 'var(--clr-maroon-accent)', color: '#FFF', fontWeight: '600' }}
                                date="Monday, February 15, 2027"
                                time="6:30 PM onwards"
                                venue={WEDDING.receptionName}
                                address={WEDDING.receptionCity}
                                notes="Celebrate the newly married couple with a toast, dinner, music and fellowship. An evening of joy and thanksgiving. Formal attire."
                                mapUrl={WEDDING.receptionMap}
                            />
                        </div>
                    </div>
                </section>

                {/* Gallery (shown only when photos are provided) */}
                {WEDDING.galleryPhotos.length > 0 && (
                    <section id="gallery-section" className="gallery-section reveal-section ornament-pattern-bg-light" style={{ padding: '80px 0' }}>
                        <div className="container">
                            <SectionHeader badge="Captured Moments" title="Memories in Frames" />
                            <div className="gallery-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginTop: '40px' }}>
                                {WEDDING.galleryPhotos.map((photo, i) => (
                                    <div key={i} className="gallery-item" style={{ borderRadius: 'var(--border-radius-md)', overflow: 'hidden', border: '2px solid var(--clr-gold-primary)', padding: '8px', background: 'var(--clr-gold-bg)', boxShadow: 'var(--shadow-soft)' }}>
                                        <div style={{ position: 'relative', width: '100%', paddingTop: '100%', overflow: 'hidden', borderRadius: 'calc(var(--border-radius-md) - 8px)' }}>
                                            <img src={photo.src} alt={photo.caption} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                        <p style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', color: 'var(--clr-maroon-deep)', margin: '10px 0 2px' }}>{photo.caption}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Venue */}
                <section id="venue-section" className="venue-section reveal-section ornament-pattern-bg-light" style={{ padding: '80px 0' }}>
                    <div className="container small-container">
                        <SectionHeader badge="The Venue" title="Where We Gather" />

                        <div className="venue-card glass-card card-hover-effect" style={{ marginTop: '40px', borderRadius: 'var(--border-radius-lg)', padding: '50px 30px', border: '2px solid var(--clr-gold-primary)', background: 'rgba(255,248,231,0.85)', boxShadow: 'var(--shadow-gold)', textAlign: 'center' }}>
                            <div className="event-icon-box" style={{ background: 'var(--clr-gold-bg)', border: '1px solid var(--clr-gold-primary)', margin: '0 auto 15px auto', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '1.6rem', color: 'var(--clr-gold-dark)' }}>
                                <i className="fa-solid fa-church"></i>
                            </div>
                            <h3 className="venue-name" style={{ fontSize: '2.1rem', color: 'var(--clr-maroon-deep)', fontFamily: 'var(--font-serif)', margin: '15px 0' }}>{WEDDING.churchName}</h3>
                            <p className="venue-address" style={{ fontSize: '1.1rem', color: 'var(--clr-dark-text)', marginBottom: '20px', fontFamily: 'var(--font-body)' }}>{WEDDING.churchCity}, India</p>

                            <div className="venue-divider" style={{ margin: '20px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--clr-gold-primary)', fontSize: '1.5rem' }}>
                                <Cross />
                            </div>

                            <p className="event-notes" style={{ fontSize: '0.95rem', color: 'var(--clr-dark-text)', fontFamily: 'var(--font-body)', lineHeight: '1.7', maxWidth: '600px', margin: '0 auto 30px auto' }}>
                                Our wedding service will be held at {WEDDING.churchName}, followed by the reception at {WEDDING.receptionName}. We look forward to worshipping and celebrating together.
                            </p>

                            <a href={WEDDING.churchMap} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ display: 'inline-flex', padding: '12px 30px', textDecoration: 'none', borderRadius: '30px', fontWeight: '600', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', border: 'none', cursor: 'pointer', gap: '8px', alignItems: 'center' }}>
                                <i className="fa-solid fa-map-location-dot"></i>
                                <span>Navigate on Google Maps</span>
                            </a>
                        </div>
                    </div>
                </section>

                {/* Blessing & Hosts */}
                <section id="blessing-section" className="blessing-section reveal-section ornament-pattern-bg-light" style={{ padding: '80px 0' }}>
                    <div className="container small-container">
                        <div className="blessing-card" style={{ border: '2px solid var(--clr-gold-primary)', background: '#1f3d63', color: 'var(--clr-light-text)', padding: '50px 30px', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-gold)', textAlign: 'center' }}>
                            <div style={{ marginBottom: '20px', color: 'var(--clr-gold-primary)', fontSize: '2.5rem' }}>
                                <Cross />
                            </div>
                            <p className="blessing-message" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--clr-gold-light)' }}>
                                May the Lord bless this marriage<br />
                                with love, joy and lasting peace.<br />
                                We humbly request your presence and your prayers.
                            </p>

                            <div className="hosts-divider" style={{ margin: '30px 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span className="hosts-divider-line" style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(212,175,55,0) 0%, rgba(212,175,55,0.4) 100%)' }}></span>
                                <span className="hosts-divider-text" style={{ padding: '0 15px', fontFamily: 'var(--font-heading)', fontSize: '0.8rem', letterSpacing: '2px', color: 'var(--clr-gold-primary)' }}>Invited with love by</span>
                                <span className="hosts-divider-line" style={{ flex: 1, height: '1px', background: 'linear-gradient(270deg, rgba(212,175,55,0) 0%, rgba(212,175,55,0.4) 100%)' }}></span>
                            </div>

                            <div className="hosts-names">
                                <h3 className="host-parent-names" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--clr-light-text)', margin: '10px 0', lineHeight: '1.5' }}>
                                    {WEDDING.groomParents}
                                    <span style={{ fontSize: '1.1rem', display: 'block', margin: '8px 0', color: 'var(--clr-gold-primary)' }}>&amp;</span>
                                    {WEDDING.brideParents}
                                </h3>
                                <p className="host-family-names" style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--clr-gold-light)', marginTop: '20px', letterSpacing: '1px', opacity: 0.8 }}>
                                    Mathew Family &nbsp;&bull;&nbsp; Samuel Family
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="app-footer" style={{ borderTop: '2px solid var(--clr-gold-primary)', background: '#14304f', position: 'relative', overflow: 'hidden' }}>
                    <div className="footer-bg-glow"></div>
                    <div className="container" style={{ position: 'relative', zIndex: 1, padding: '50px 0 25px 0' }}>
                        <div className="footer-logo" style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'var(--clr-gold-primary)', letterSpacing: '2px' }}>{WEDDING.groom[0]} &bull; {WEDDING.bride[0]}</div>
                        <h2 className="footer-heading" style={{ fontFamily: 'var(--font-heading)', color: 'var(--clr-gold-light)', fontSize: '2.5rem', margin: '15px 0' }}>{WEDDING.groom} &amp; {WEDDING.bride}</h2>
                        <p className="footer-tagline" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--clr-light-text)', opacity: 0.8, maxWidth: '500px', margin: '0 auto 20px auto' }}>With thanksgiving to God, and gratitude to you for sharing in our special day.</p>
                        <div className="footer-divider" style={{ margin: '20px 0', color: 'var(--clr-gold-primary)', fontSize: '1.2rem' }}><Cross /></div>
                        <p className="footer-copyright" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)', letterSpacing: '0.5px' }}>&copy; 2027 {WEDDING.groom} &amp; {WEDDING.bride}. Built with love.</p>
                    </div>
                </footer>

            </div>
        </>
    );
}

export default App;
