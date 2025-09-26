import { useEffect } from 'react'

const Marquee = () => {
  useEffect(() => {
    // Initialize jQuery Marquee after component mounts
    // Check if jQuery and marquee plugin are available globally
    if (typeof $ !== 'undefined' && $.fn.marquee) {
      // Use exact same selector and configuration as main.js
      if ($('.marquee_mode').length) {
        $('.marquee_mode').marquee({
          speed: 20,
          gap: 35,
          delayBeforeStart: 0,
          direction: 'left',
          duplicated: true,
          pauseOnHover: true,
          startVisible: true,
        });
      }

      // Cleanup function
      return () => {
        if ($('.marquee_mode').length) {
          $('.marquee_mode').marquee('destroy');
        }
      };
    }
  }, []);

  return (
    <section className="marquee__area section-pt-120">
      <div className="slider__marquee clearfix marquee-wrap">
        <div className="marquee_mode marquee__group">
          <h6 className="marquee__item">You will hold the way you love Webzo</h6>
          <h6 className="marquee__item">You will hold the way you love Webzo</h6>
        </div>
      </div>
    </section>
  )
}

export default Marquee