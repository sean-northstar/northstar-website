import React from 'react';
import './Livestream.css';

const CALL_IN_FORM_URL = 'https://forms.gle/n5PnLwYYB3FVQCRX6';

const Livestream: React.FC = () => {
  return (
    <div className="livestream-page">
      <main className="livestream-main">
        <div className="livestream-content">
          <h1 className="livestream-title">Call in to our livestream</h1>
          <p className="livestream-when">Wednesday 23rd December · 8pm on YouTube</p>

          <img
            src="/images/livestream.webp"
            alt="Northstar livestream poster: Wednesday 23rd December, 8pm on YouTube. Games, hot takes and special guests. Call in live and talk to us on air!"
            className="livestream-poster"
          />

          <div className="livestream-text">
            <p>
              This Christmas Eve Eve, the Northstar boys are going live for the very first time! 🎄🔴
            </p>
            <p>
              Expect hot takes, your questions answered and catch-ups with some fan-favourite guests.
              Most importantly, we want to hear from YOU. Got a question or a hot take you want to
              discuss on air? 🫵🏽
            </p>
            <p>
              Fill out the Google form for your chance to call in live. Selected callers will get an
              email the day before with the time and call-in details.
            </p>
            <p>It's going to be a fun, festive night!</p>
          </div>

          <a
            href={CALL_IN_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="livestream-button"
          >
            Apply to call in
          </a>
        </div>
      </main>
    </div>
  );
};

export default Livestream;
