import { useState } from 'react'

const FAQ = () => {
  const [openAccordion, setOpenAccordion] = useState(0)

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? -1 : index)
  }

  return (
    <section className="faq__area section-py-120">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="faq__img" data-aos="fade-right" data-aos-delay="0">
              <img src="/assets/img/images/faq_img.png" alt="img" />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="faq__content" data-aos="fade-left" data-aos-delay="0">
              <div className="section__title mb-60">
                <span className="sub-title">faq & ans</span>
                <h2 className="title">Get every <span>single</span> <br /> answer</h2>
              </div>
              <div className="faq__wrap">
                <div className="accordion" id="accordionExample">
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${openAccordion !== 0 ? 'collapsed' : ''}`}
                        type="button"
                        onClick={() => toggleAccordion(0)}
                        aria-expanded={openAccordion === 0}
                      >
                        Main purpose of a cryptocurrency
                      </button>
                    </h2>
                    <div
                      className={`accordion-collapse collapse ${openAccordion === 0 ? 'show' : ''}`}
                    >
                      <div className="accordion-body">
                        <p>The private key, stored securely in the wallet, allows you to sign transactions and prove ownership of the funds cryptocurrency wallet.</p>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${openAccordion !== 1 ? 'collapsed' : ''}`}
                        type="button"
                        onClick={() => toggleAccordion(1)}
                        aria-expanded={openAccordion === 1}
                      >
                        How can I make refund?
                      </button>
                    </h2>
                    <div
                      className={`accordion-collapse collapse ${openAccordion === 1 ? 'show' : ''}`}
                    >
                      <div className="accordion-body">
                        <p>The private key, stored securely in the wallet, allows you to sign transactions and prove ownership of the funds cryptocurrency wallet.</p>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${openAccordion !== 2 ? 'collapsed' : ''}`}
                        type="button"
                        onClick={() => toggleAccordion(2)}
                        aria-expanded={openAccordion === 2}
                      >
                        How do they operate on blockchain?
                      </button>
                    </h2>
                    <div
                      className={`accordion-collapse collapse ${openAccordion === 2 ? 'show' : ''}`}
                    >
                      <div className="accordion-body">
                        <p>The private key, stored securely in the wallet, allows you to sign transactions and prove ownership of the funds cryptocurrency wallet.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ