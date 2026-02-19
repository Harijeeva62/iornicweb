import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 48,
    hours: 15,
    minutes: 57,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <div className="logo-icon">
                <img src='/images/icon.webp' alt="Logo" />
              </div>
         
            </div>
            <ul className="nav-menu">
              <li><a href="#home">HOME</a></li>
              <li><a href="#about">ABOUT</a></li>
              <li><a href="#features">FEATURES</a></li>
              <li><a href="#roadmap">ROADMAP</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#insights">INSIGHTS</a></li>
            </ul>
            <button className="btn-primary">TRY IT NOW</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="badge">
                <div className="badge-icon"></div>
                <span>A NEW SMART BLOCK CHAIN</span>
              </div>
              <h1 className="hero-title">
                Investing in<br />
                thing backed<br />
                by products
              </h1>
              <div className="hero-buttons">
                  <button className="btn-gradient btn-icon">
                  <img src="/images/writer_1x.webp" alt="Expand" />
                  WHITEPAPER
                </button>
               
               
                <button className="btn-dark btn-icon">
                   <img src="/images/paper_1x.webp" alt="Expand" />
                 
                  PURCHASE TOKEN
                </button>
               
              </div>
            </div>
            <div className="hero-image">
              <img src="/images/image_4x.webp" alt="Crypto illustration" />
            </div>
          </div>
        </div>
      </section>

      {/* Token Sale Section */}
      <section className="token-sale">
        <div className="container">
          <div className="token-grid">
            {/* Token Progress */}
            <div className="token-card">
              <h2 className="section-title">Token sales progress</h2>
              <div className="token-stats">
                <div className="stat">
                  <span className="stat-label">TOTAL COIN</span>
                  <span className="stat-value">3,499,000</span>
                </div>
                <div className="stat">
                  <span className="stat-label">RAISED</span>
                  <span className="stat-value">5,723 coin</span>
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
              <div className="caps">
                <div className="cap">
                  <span className="cap-label">SOFT CAP</span>
                  <span className="cap-value">57,000</span>
                </div>
                <div className="cap">
                  <span className="cap-label">HARD CAP</span>
                  <span className="cap-value">2,500,000</span>
                </div>
              </div>
              <div className="countdown">
                <h3>Token sale ends in:</h3>
                <div className="countdown-timer">
                  {timeLeft.days} : {timeLeft.hours} : {timeLeft.minutes} : {timeLeft.seconds}
                </div>
              </div>
              <button className="btn-gradient btn-full">REGISTER & BUY TOKEN</button>
            </div>

            {/* Sales Information */}
            <div className="token-card">
              <h2 className="section-title">Sales information</h2>
              <div className="info-list">
                <div className="info-item">
                  <span className="info-label">PUBLIC SALES START IN</span>
                  <span className="info-value">JANUARY 01, 2025</span>
                </div>
                <div className="info-item">
                  <span className="info-label">SALE ENDS</span>
                  <span className="info-value">DECEMBER 30, 2026</span>
                </div>
                <div className="info-item">
                  <span className="info-label">TOKEN SUPPLY</span>
                  <span className="info-value">499,000,000</span>
                </div>
                <div className="info-item">
                  <span className="info-label">T. ALLOCATED FOR ICO</span>
                  <span className="info-value">299,000,000</span>
                </div>
                <div className="info-item">
                  <span className="info-label">HARD CAP</span>
                  <span className="info-value">JANUARY 01, 2025</span>
                </div>
                <div className="info-item">
                  <span className="info-label">SOFT CAP</span>
                  <span className="info-value">JANUARY 01, 2025</span>
                </div>
                <div className="info-item">
                  <span className="info-label">TOKEN VALUE</span>
                  <span className="info-value">JANUARY 01, 2025</span>
                </div>
                <div className="info-item">
                  <span className="info-label">ACCEPTED</span>
                  <span className="info-value highlight">ETH, BTC, SHIV, CRT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Text */}
      <section className="marquee-section">
        <div className="marquee">
          <div className="marquee-content">
            <span className="marquee-text">Most powerful & optimise solutions for ICO platform</span>
            <span className="marquee-text">Most powerful & optimise solutions for ICO platform</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <div className="section-header">
            <div className="badge">
              <div className="badge-icon"></div>
              <span>WHY CHOOSE US</span>
            </div>
            <h2 className="section-title-large">Core features of Iconic</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/images/vector_4x.webp" alt="Lower transaction fee" />
              </div>
              <h3>Lower transaction fee</h3>
              <p>A decentralized all-in-one platform accessible to consumers & brands with lower transaction fees & operational costs.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/images/11_1x.webp" alt="C2C transactions" />
              </div>
              <h3>C2C transactions</h3>
              <p>C2C transactions involve direct exchanges of goods or services between consumers, usually via online platforms.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src="/images/vector_1x.webp" alt="Secure & flexibility" />
              </div>
              <h3>Secure & flexibility</h3>
              <p>Our site provides secure encryption and flexible, customizable options for a safe, personalized experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="brands">
        <div className="container">
          <div className="section-header">
            <div className="brand-label">SUPPORTED BY GLOBAL BRANDS</div>
          </div>
          <div className="brand-slider">
            <div className="brand-track">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="brand-item">
                  <img src={`/images/brand-${i}.webp`} alt={`Brand ${i}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="roadmap" id="roadmap">
        <div className="container">
          <div className="roadmap-layout">
            <div className="roadmap-info">
              <div className="badge">
                <div className="badge-icon"></div>
                <span>ROADMAP</span>
              </div>
              <h2 className="section-title-large">Timeline about details<br />funding & development<br />goals.</h2>
              <div className="roadmap-illustration">
                <img src="/images/roadmap.webp" alt="Roadmap" />
              </div>
            </div>
            <div className="roadmap-timeline">
              <div className="timeline-side timeline-left">
                <div className="timeline-item">
                  <div className="timeline-date">FEBRUARY 01, 2025</div>
                  <div className="timeline-title">Creation of the idea of iconic project</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-date">JANUARY 21, 2025</div>
                  <div className="timeline-title">Creation of the idea of iconic project</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-date">JANUARY 21, 2025</div>
                  <div className="timeline-title">Launch of crypto converter</div>
                </div>
              </div>
              <div className="timeline-line"></div>
              <div className="timeline-side timeline-right">
                <div className="timeline-item">
                  <div className="timeline-date">JANUARY 01, 2025</div>
                  <div className="timeline-title">Creation of the idea of iconic project</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-date">JANUARY 21, 2025</div>
                  <div className="timeline-title">Start of ICO project worldwide</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-date">JANUARY 21, 2025</div>
                  <div className="timeline-title">Launch of the tutorial and resource</div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-date">JANUARY 21, 2025</div>
                  <div className="timeline-title">Launch of Iconic mobile version (iOs)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="container">
          <div className="section-header">
            <div className="badge">
              <div className="badge-icon"></div>
              <span>OUR ADVISORS</span>
            </div>
            <h2 className="section-title-large">Meet with our avengers</h2>
          </div>
          <div className="team-grid">
            {[
              { name: 'Javier C. Emerson', role: 'FOUNDER' },
              { name: 'Diego H. Redmond', role: 'CEO' },
              { name: 'Julian T. Beaumont', role: 'HEAD ADVISOR' }
            ].map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={`/images/team-${index + 1}.webp`} alt={member.name} />
                </div>
                <div className="team-info">
                  <div className="team-details">
                    <span className="team-role">{member.role}</span>
                    <h3 className="team-name">{member.name}</h3>
                  </div>
                  <div className="team-social">
                    <a href="#" className="social-icon">
                      <img src="/images/telgram_1x.webp" alt="Telegram" />
                    </a>

                    <a href="#" className="social-icon">
                      <img src="/images/youtube_1x.webp" alt="YouTube" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Token Allocation */}
      <section className="allocation">
        <div className="container">
          <div className="allocation-layout">
            <div className="allocation-chart">
              <img src="/images/image_1x.webp" alt="Token Allocation" />
            </div>
            <div className="allocation-details">
              <div className="badge">
                <div className="badge-icon"></div>
                <span>SUMMARY OF ICO</span>
              </div>
              <h2 className="section-title-large">Token allocation summary</h2>
              <div className="allocation-list">
                <div className="allocation-item">
                  <div className="allocation-info">
                    <span className="allocation-label">Token Offer -</span>
                    <span className="allocation-value">46.000.000</span>
                  </div>
                  <div className="allocation-bar"><div className="bar-fill" style={{ width: '30%' }}></div></div>
                </div>
                <div className="allocation-item">
                  <div className="allocation-info">
                    <span className="allocation-label">UTO Bounties -</span>
                    <span className="allocation-value">11.500.000</span>
                  </div>
                  <div className="allocation-bar"><div className="bar-fill" style={{ width: '45%' }}></div></div>
                </div>
                <div className="allocation-item">
                  <div className="allocation-info">
                    <span className="allocation-label">UTO Community Reserve -</span>
                    <span className="allocation-value">423.000.000</span>
                  </div>
                  <div className="allocation-bar"><div className="bar-fill" style={{ width: '25%' }}></div></div>
                </div>
                <div className="allocation-item">
                  <div className="allocation-info">
                    <span className="allocation-label">UTO Community Building -</span>
                    <span className="allocation-value">23.000.000</span>
                  </div>
                  <div className="allocation-bar"><div className="bar-fill" style={{ width: '35%' }}></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonus Tiers */}
      <section className="bonus-tiers">
        <div className="container">
          <div className="tiers-grid">
            <div className="tier-card">
              <div className="tier-label">PRE-SALES</div>
              <div className="tier-percentage">25%</div>
              <div className="tier-subtitle">EARLY-BONUS</div>
            </div>
            <div className="tier-card">
              <div className="tier-label">ICO SALES-WEEK 1</div>
              <div className="tier-percentage">15%</div>
              <div className="tier-subtitle">EARLY-BONUS</div>
            </div>
            <div className="tier-card">
              <div className="tier-label">ICO SALES-WEEK 2</div>
              <div className="tier-percentage">1%</div>
              <div className="tier-subtitle">EARLY-BONUS</div>
            </div>
          </div>
          <button className="btn-gradient btn-large">PURCHASE NOW</button>
        </div>
      </section>

      {/* Platform Section */}
      <section className="platform">
        <div className="container">
          <div className="platform-layout">
            <div className="platform-info">
              <div className="badge">
                <div className="badge-icon"></div>
                <span>AVAILABLE PLATFORM</span>
              </div>
              <h2 className="section-title-large">Our Iconic is available in multi-device</h2>
              <p className="platform-description">
                Try it now for free on iOS, Android, PC, Web - whatever your flavor, we've got you covered.
              </p>
              <div className="platform-icons">
                <div className="platform-icon">
                  <img src="/images/apple_1x.webp" alt="Mobile" />
                </div>
                <div className="platform-icon">
                  <img src="/images/play_1x.webp" alt="Desktop" />
                </div>
                <div className="platform-icon">
                  <img src="/images/windows_1x.webp" alt="Web" />

                </div>
                <div className="platform-icon">
                  <img src="/images/link_1x.webp" alt="Web" />
                </div>
              </div>
            </div>
            <div className="platform-faq" id="faq">
              <div className="faq-item active">
                <button className="faq-toggle">
                  <img src="/images/add_1x.webp" alt="Expand" />
                </button>
                <div className="faq-content">
                  <h3>How does blockchain ensure transaction security?</h3>
                </div>
              </div>
              <div className="faq-item expanded">
                <button className="faq-toggle">
                  <img src="/images/close_1x.webp" alt="Expand" />
                </button>
                <div className="faq-content">
                  <h3>How do you store cryptocurrencies securely?</h3>
                  <p>Once a transaction is recorded in a block and added to the blockchain, it cannot be altered without consensus from the network, ensuring data integrity. Ensure that all participants agree on the validity of transactions before they are added to the blockchain.</p>
                </div>
              </div>
              <div className="faq-item">
                <button className="faq-toggle">
                  <img src="/images/add_1x.webp" alt="Expand" />
                </button>
                <div className="faq-content">
                  <h3>How does blockchain ensure transaction security?</h3>
                </div>
              </div>
              <div className="faq-item">
              <button className="faq-toggle">
                  <img src="/images/add_1x.webp" alt="Expand" />
                </button>
                <div className="faq-content">
                  <h3>How does blockchain ensure transaction security?</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <div className="container">
          <div className="contact-card">
             <img
        src="/images/vector_1x.webp"
        alt="left design"
        className="contact-img contact-img-left"
      />

      {/* RIGHT IMAGE */}
      <img
        src="/images/left1.webp"
        alt="right design"
        className="contact-img contact-img-right"
      />
            <div className="section-header">
              <div className="badge badge-white">
                <div className="badge-icon"></div>
                <span>GET IN TOUCH</span>
              </div>
              <h2 className="section-title-large">Ask anything from anywhere!</h2>
            </div>
            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="E.g. Jhon" />
                </div>
                <div className="form-group">
                  <label>Email address</label>
                  <input type="email" placeholder="info@" />
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Let us know" rows="6"></textarea>
              </div>
              <div className='sumbitbtn'>
                 <button type="submit" className="btn-dark btn-large sub">SUBMIT</button>
                 </div>
             
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p>Copyright & design by FramerDevs - 2024</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
