import { useEffect } from 'react'

const Brand = () => {
  useEffect(() => {
    // Initialize Swiper after component mounts
    // Check if Swiper is available globally (loaded via script tag)
    if (typeof Swiper !== 'undefined') {
      const brandSwiper = new Swiper('.brand-active', {
        // Exact same configuration as main.js
        slidesPerView: 6,
        spaceBetween: 24,
        loop: true,
        autoplay: {
          delay: 4000,
        },
        breakpoints: {
          '1500': {
            slidesPerView: 6,
          },
          '1200': {
            slidesPerView: 5,
          },
          '992': {
            slidesPerView: 4,
          },
          '768': {
            slidesPerView: 3,
          },
          '576': {
            slidesPerView: 3,
          },
          '0': {
            slidesPerView: 2,
          },
        },
      });

      // Cleanup function to destroy swiper instance
      return () => {
        if (brandSwiper) {
          brandSwiper.destroy(true, true);
        }
      };
    }
  }, []);

  return (
    <div className="brand__area">
      <div className="container">
        <div className="brand__item-wrap">
          <div className="swiper-container fix brand-active">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <div className="brand__item">
                  <img src="/assets/img/brand/brand_01.svg" alt="logo" />
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand__item">
                  <img src="/assets/img/brand/brand_02.svg" alt="logo" />
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand__item">
                  <img src="/assets/img/brand/brand_03.svg" alt="logo" />
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand__item">
                  <img src="/assets/img/brand/brand_04.svg" alt="logo" />
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand__item">
                  <img src="/assets/img/brand/brand_05.svg" alt="logo" />
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand__item">
                  <img src="/assets/img/brand/brand_06.svg" alt="logo" />
                </div>
              </div>
              <div className="swiper-slide">
                <div className="brand__item">
                  <img src="/assets/img/brand/brand_04.svg" alt="logo" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Brand