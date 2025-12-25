import React, { useState } from 'react';

const Offer_text = () => {
  const [showOffer, setShowOffer] = useState(true);

  if (!showOffer) return null;

  return (
    <div className="offer-bar">
      <marquee>🔥 Special Offer: Flat 50% OFF on selected items!</marquee>

      <button
        className="offer-close"
        onClick={() => setShowOffer(false)}
      >
        ✕
      </button>
    </div>
  );
};

export default Offer_text;
