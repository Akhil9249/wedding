import React from 'react';
import './AhmedabadReception.css';
import ornamentImg from '../../assets/images/ornament.webp';
import ahmedabadReceptionImg from '../../assets/images/ahmedabad-reception.png';
import rectangleImg from '../../assets/images/Rectangle.webp';
import { weddingData } from '../../data/weddingData';
import { GiClick } from 'react-icons/gi';

/**
 * Displays the secondary Ahmedabad wedding reception invitation details and family regards.
 */
export default function AhmedabadReception({ data }) {
  const info = data || weddingData.ahmedabadReception;

  const graceText =
    info?.graceText ||
    (Array.isArray(info?.graceLines) ? info.graceLines.join(' ') : null) ||
    "By the grace of Lord Ganesha and the blessings of our elders, we request your gracious presence at the sacred wedding reception of";

  const closingText =
    info?.closingText ||
    (Array.isArray(info?.closingLines) ? info.closingLines.join(' ') : null) ||
    "With hearts full of love and gratitude, we seek your blessings and presence as they begin their new journey together.";

  return (
    <section
      className="ahmedabad-reception"
      aria-label="Ahmedabad Wedding Reception Details"
    >
      <div className="ahmedabad-reception-overlay" aria-hidden="true"></div>

      <div className="ahmedabad-reception-content">
        {/* Top Decorative Ornament */}
        <div className="ahmedabad-ornament-wrap scroll-reveal">
          <img
            src={ornamentImg}
            alt=""
            className="ahmedabad-ornament-img"
            width="82"
            height="35"
            aria-hidden="true"
          />
        </div>

        {/* Invocation Text */}
        <p className="ahmedabad-grace-text scroll-reveal">
          {graceText}
        </p>

        {/* Date & Time */}
        <div className="ahmedabad-schedule scroll-reveal">
          <p className="schedule-date">{info?.date || "Date: Sunday, 17th January 2027"}</p>
          <p className="schedule-time">{info?.time || "Time: 7:00 PM onwards"}</p>
        </div>

        {/* Venue Pill Button */}
        <div className="ahmedabad-venue-wrapper scroll-reveal">
          <a
            href={info?.mapUrl || "https://maps.google.com/?q=Vraj+Garden+Club+House+Ahmedabad"}
            target="_blank"
            rel="noopener noreferrer"
            className="ahmedabad-venue-box"
            aria-label="View Venue on Google Maps"
          >
            <span className="ahmedabad-venue-text">
              {info?.venue || "Venue: Vraj Garden Club House, Ahmedabad"}
            </span>
            <GiClick className="ahmedabad-venue-click-icon" aria-hidden="true" />
          </a>
        </div>

        {/* Closing Blessing Request */}
        <p className="ahmedabad-closing-text scroll-reveal">
          {closingText}
        </p>

        {/* With Regards */}
        <div className="ahmedabad-regards-block scroll-reveal">
          <p className="ahmedabad-regards-label">{info?.regardsLabel || "With Regards"}</p>
          <p className="ahmedabad-regards-name">{info?.regardsName || "S.A.Airconditioning"}</p>
        </div>

        {/* Blessings Only */}
        <p className="ahmedabad-blessings-only scroll-reveal">
          {info?.blessingsNote || "Blessings Only"}
        </p>

        {/* Garden & Poolside Couple Illustration */}
        <div className="ahmedabad-illustration-wrapper scroll-reveal">
          <img
            src={ahmedabadReceptionImg}
            alt="Bride and groom standing beneath illuminated trees beside a reflecting pool"
            className="ahmedabad-illustration-img"
            width="375"
            height="246"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Conceptualised & Crafted By Badge */}
        <div className="ahmedabad-crafted-by-wrap scroll-reveal">
          <img
            src={rectangleImg}
            alt="Conceptualised & crafted by Urban Knots"
            className="ahmedabad-crafted-by-img"
            width="76"
            height="24"
          />
        </div>
      </div>
    </section>
  );
}
