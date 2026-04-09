import { useState } from 'react'
import background from './assets/Background.jpg'
import logo from './assets/logo.png'
import translations from './translations'
import './App.css'

function App() {
  const [lang, setLang] = useState('en')
  const t = translations[lang]

  const [formData, setFormData] = useState({
    vin: '',
    fullName: '',
    phone: '',
    email: '',
    promoCode: '',
    consentContact: false,
    consentDisclaimer: false,
  })

  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [showTerms, setShowTerms] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!formData.vin || formData.vin.length !== 17) {
      newErrors.vin = t.vinError
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = t.fullNameError
    }
    if (!formData.phone || !/^\+?[\d\s\-().]{7,20}$/.test(formData.phone)) {
      newErrors.phone = t.phoneError
    }
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.emailError
    }
    if (!formData.consentContact) {
      newErrors.consentContact = t.consentContactError
    }
    if (!formData.consentDisclaimer) {
      newErrors.consentDisclaimer = t.consentDisclaimerError
    }
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleVinChange = (e) => {
    const val = e.target.value.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '')
    setFormData((prev) => ({ ...prev, vin: val }))
    if (errors.vin) setErrors((prev) => ({ ...prev, vin: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setIsLoading(true)

    // REEMPLAZA ESTA URL CON TU URL DE GOOGLE APPS SCRIPT
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzFWhutDwNlYGBOHX_2ag72EduO3l452XycgJ3Q_K2v69sWlWlUhXCwSyqx5UtrieR0/exec"

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', 
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      // Con no-cors no podemos ver la respuesta, pero si no hay error procedemos
      setSubmitted(true)
    } catch (error) {
      console.error('Error al enviar:', error)
      setErrors({ submit: 'Hubo un error al enviar tus datos. Por favor intenta de nuevo.' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCallCenter = () => {
    window.location.href = 'tel:8889907112'
  }

  const toggleTerms = (e) => {
    if (e) e.preventDefault()
    setShowTerms(!showTerms)
  }

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'es' : 'en'))
  }

  return (
    <div className="app-wrapper" style={{ backgroundImage: `url(${background})` }}>
      <div className="overlay" />
      <div className="particles">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`particle particle-${i + 1}`} />
        ))}
      </div>

      <div className="content-wrapper">
        <header className="site-header">
          <div className="logo-area">
            <div className="logo-icon">
              <img src={logo} alt="Apex Auto Solutions Inc Logo" className="logo-img" style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: '50%' }} />
            </div>
            <div className="logo-text">
              <span className="logo-brand">Apex Auto Solutions Inc</span>
              <span className="logo-sub">{t.financialAdvisory}</span>
            </div>
          </div>
          <div className="header-right">
            <a href="tel:(888) 990-7112" className="header-phone">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              (888) 990-7112
            </a>
            <div className="lang-switch" id="lang-switch" onClick={toggleLang} role="button" tabIndex={0} aria-label="Toggle language">
              <span className={`lang-label ${lang === 'en' ? 'lang-active' : ''}`}>EN</span>
              <div className="lang-toggle">
                <div className={`lang-thumb ${lang === 'es' ? 'lang-thumb-on' : ''}`} />
              </div>
              <span className={`lang-label ${lang === 'es' ? 'lang-active' : ''}`}>ES</span>
            </div>
          </div>
        </header>

        <section className="hero-section">
          <div className="hero-badge">
            <span className="badge-dot" />
            {t.heroBadge}
          </div>
          <h1 className="hero-title">
            {t.heroTitle1}<span className="gradient-text">{t.heroTitleHighlight}</span>{t.heroTitle2}
          </h1>
          <p className="hero-subtitle">
            {t.heroSubtitle}
          </p>

          <div className="stats-row"> 
            <div className="stat-item">
              <span className="stat-num">{t.statSavings}</span>
              <span className="stat-label">{t.statSavingsLabel}</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-num">{t.statCustomers}</span>
              <span className="stat-label">{t.statCustomersLabel}</span>
            </div>
          </div>
        </section>

        <div className="main-content">
          <div className="form-container">
            {!submitted ? (
              <>
                <div className="form-header">
                  <h2 className="form-title">{t.formTitle}</h2>
                  <p className="form-desc">{t.formDesc}</p>
                </div>

                <form onSubmit={handleSubmit} className="lead-form" id="lead-form" noValidate>
                  <div className="field-group">
                    <label htmlFor="vin" className="field-label">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="label-icon">
                        <rect x="2" y="7" width="20" height="14" rx="2" />
                        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                        <line x1="12" y1="12" x2="12" y2="16" />
                        <line x1="10" y1="14" x2="14" y2="14" />
                      </svg>
                      {t.vinLabel} <span className="required">*</span>
                    </label>
                    <input
                      id="vin"
                      name="vin"
                      type="text"
                      maxLength={17}
                      value={formData.vin}
                      onChange={handleVinChange}
                      placeholder={t.vinPlaceholder}
                      className={`field-input ${errors.vin ? 'field-error' : ''} ${formData.vin.length === 17 ? 'field-success' : ''}`}
                    />
                    <div className="vin-counter">{formData.vin.length}/17</div>
                    {errors.vin && <p className="error-msg">{errors.vin}</p>}
                    <p className="field-hint">{t.vinHint}</p>
                  </div>

                  <div className="field-group">
                    <label htmlFor="fullName" className="field-label">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="label-icon">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      {t.fullNameLabel} <span className="required">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder={t.fullNamePlaceholder}
                      className={`field-input ${errors.fullName ? 'field-error' : ''}`}
                    />
                    {errors.fullName && <p className="error-msg">{errors.fullName}</p>}
                  </div>

                  <div className="field-row">
                    <div className="field-group">
                      <label htmlFor="phone" className="field-label">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="label-icon">
                          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                        </svg>
                        {t.phoneLabel} <span className="required">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.phonePlaceholder}
                        className={`field-input ${errors.phone ? 'field-error' : ''}`}
                      />
                      {errors.phone && <p className="error-msg">{errors.phone}</p>}
                    </div>

                    <div className="field-group">
                      <label htmlFor="email" className="field-label">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="label-icon">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                        {t.emailLabel} <span className="required">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t.emailPlaceholder}
                        className={`field-input ${errors.email ? 'field-error' : ''}`}
                      />
                      {errors.email && <p className="error-msg">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="promoCode" className="field-label">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="label-icon">
                        <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
                        <line x1="7" y1="7" x2="7.01" y2="7" />
                      </svg>
                      {t.promoLabel} <span className="optional">{t.promoOptional}</span>
                    </label>
                    <input
                      id="promoCode"
                      name="promoCode"
                      type="text"
                      value={formData.promoCode}
                      onChange={handleChange}
                      placeholder={t.promoPlaceholder}
                      className="field-input"
                    />
                  </div>

                  <div className="disclaimer-box">
                    <div className="disclaimer-header">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="disclaimer-icon">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      {t.disclaimerTitle}
                    </div>
                    <p className="disclaimer-text">
                      {t.disclaimerText}
                    </p>
                  </div>

                  <div className="checkboxes-area">
                    <label className={`checkbox-label ${errors.consentContact ? 'checkbox-error' : ''}`} htmlFor="consentContact">
                      <input
                        id="consentContact"
                        name="consentContact"
                        type="checkbox"
                        checked={formData.consentContact}
                        onChange={handleChange}
                        className="checkbox-input"
                      />
                      <span className="checkbox-custom" />
                      <span className="checkbox-text">
                        {t.consentContactText} <span className="required">*</span>
                      </span>
                    </label>
                    {errors.consentContact && <p className="error-msg">{errors.consentContact}</p>}

                    <label className={`checkbox-label ${errors.consentDisclaimer ? 'checkbox-error' : ''}`} htmlFor="consentDisclaimer">
                      <input
                        id="consentDisclaimer"
                        name="consentDisclaimer"
                        type="checkbox"
                        checked={formData.consentDisclaimer}
                        onChange={handleChange}
                        className="checkbox-input"
                      />
                      <span className="checkbox-custom" />
                      <span className="checkbox-text">
                        {t.consentDisclaimerText1}<a href="#terms" onClick={toggleTerms} className="link-terms">{t.consentDisclaimerLink1}</a>{t.consentDisclaimerText2}<a href="#terms" onClick={toggleTerms} className="link-terms">{t.consentDisclaimerLink2}</a>{t.consentDisclaimerText3} <span className="required">*</span>
                      </span>
                    </label>
                    {errors.consentDisclaimer && <p className="error-msg">{errors.consentDisclaimer}</p>}
                  </div>

                  <button
                    id="submit-form-btn"
                    type="submit"
                    className={`submit-btn ${isLoading ? 'btn-loading' : ''}`}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="btn-inner">
                        <span className="spinner" />
                        {t.submitLoading}
                      </span>
                    ) : (
                      <span className="btn-inner">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-icon">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                        {t.submitBtn}
                      </span>
                    )}
                  </button>

                  <p className="form-privacy">
                    {t.formPrivacy}
                  </p>
                </form>
              </>
            ) : (
              <div className="success-state">
                <div className="success-icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h2 className="success-title">{t.successTitle}</h2>
                <p className="success-msg">
                  {t.successMsg1}<strong>{formData.fullName.split(' ')[0]}</strong>{t.successMsg2}<strong>{formData.phone}</strong>.
                </p>
                <div className="success-details">
                  <div className="success-detail-item">
                    <span className="detail-label">{t.registeredVin}</span>
                    <span className="detail-value">{formData.vin}</span>
                  </div>
                  <div className="success-detail-item">
                    <span className="detail-label">{t.confirmationEmail}</span>
                    <span className="detail-value">{formData.email}</span>
                  </div>
                </div>
                <button
                  id="call-center-success-btn"
                  className="cta-call-btn"
                  onClick={handleCallCenter}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  {t.callCenterBtn}
                </button>
              </div>
            )}
          </div>

          <div className="sidebar">
            <div className="cta-card">
              <div className="cta-pulse">
                <div className="pulse-ring" />
                <div className="pulse-ring pulse-ring-2" />
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cta-phone-icon">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
              <h3 className="cta-title">{t.ctaTitle}</h3>
              <p className="cta-desc">{t.ctaDesc}</p>
              <button
                id="call-center-btn"
                className="cta-call-btn"
                onClick={handleCallCenter}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                {t.callCenterBtn}
              </button>
              <div className="cta-hours">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="hours-icon">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {t.ctaHours}
              </div>
            </div>

            <div className="benefits-card">
              <h3 className="benefits-title">{t.benefitsTitle}</h3>
              <ul className="benefits-list">
                <li className="benefit-item">
                  <span className="benefit-check">✓</span>
                  <span>{t.benefit1}</span>
                </li>
                <li className="benefit-item">
                  <span className="benefit-check">✓</span>
                  <span>{t.benefit2}</span>
                </li>
                <li className="benefit-item">
                  <span className="benefit-check">✓</span>
                  <span>{t.benefit3}</span>
                </li>
                <li className="benefit-item">
                  <span className="benefit-check">✓</span>
                  <span>{t.benefit4}</span>
                </li>
                <li className="benefit-item">
                  <span className="benefit-check">✓</span>
                  <span>{t.benefit5}</span>
                </li>
              </ul>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">
                "Apex Auto Solutions is a great company. The representative Arlene was informative and professional. She helped assist me with my concerns providing details needed regarding my situation. Overall, I definitely appreciate the services provided and recommend Apex Auto Solutions to anyone in need of financial services."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">V</div>
                <div>
                  <div className="author-name">Vanessa Clark.</div>
                  <div className="author-location">Miami, FL</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="site-footer">
          <div className="footer-legal">
            <p>
              {t.footerRights} | <a href="#privacy" onClick={toggleTerms} id="privacy-link" className="footer-link">{t.footerPrivacy}</a> | <a href="#terms" onClick={toggleTerms} id="terms-link" className="footer-link">{t.footerTerms}</a>
            </p>
            <p className="footer-disclaimer">
              {t.footerDisclaimer}
            </p>
          </div>
        </footer>
      </div>

      {/* MODAL DE TÉRMINOS Y CONDICIONES */}
      {showTerms && (
        <div className="modal-overlay" onClick={toggleTerms}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={toggleTerms}>×</button>
            <div className="modal-content">
              <h1>{t.modalTitle}</h1>
              <p className="modal-intro">{t.modalIntro}</p>
              
              <div className="term-section">
                <h3>{t.term1Title}</h3>
                <p>{t.term1Text}</p>
              </div>

              <div className="term-section">
                <h3>{t.term2Title}</h3>
                <p>{t.term2Text}</p>
              </div>

              <div className="term-section">
                <h3>{t.term3Title}</h3>
                <p>{t.term3Text}</p>
              </div>

              <div className="term-section">
                <h3>{t.term4Title}</h3>
                <p>{t.term4Text}</p>
              </div>

              <div className="term-section">
                <h3>{t.term5Title}</h3>
                <p>{t.term5Text}</p>
              </div>

              <div className="term-section">
                <h3>{t.term6Title}</h3>
                <p>{t.term6Text}</p>
              </div>

              <div className="term-section">
                <h3>{t.term7Title}</h3>
                <p>{t.term7Text}</p>
              </div>

              <div className="term-section">
                <h3>{t.term8Title}</h3>
                <p>{t.term8Text}</p>
              </div>

              <div className="term-section">
                <h3>{t.term9Title}</h3>
                <p>{t.term9Text}</p>
              </div>

              <div className="modal-contact">
                <h3>{t.modalContactTitle}</h3>
                <p>{t.modalContactText}</p>
                <ul>
                  <li><strong>Email:</strong> support@apexautosolutionsinc.com</li>
                  <li><strong>{lang === 'en' ? 'Phone' : 'Teléfono'}:</strong> (888) 990-7112</li>
                  <li><strong>{lang === 'en' ? 'Website' : 'Sitio web'}:</strong> www.apexautosolutions.com</li>
                </ul>
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-close-btn" onClick={toggleTerms}>{t.modalUnderstand}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
