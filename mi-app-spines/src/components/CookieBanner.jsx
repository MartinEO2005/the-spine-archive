import React from 'react';
import CookieConsent from 'react-cookie-consent';

// Consent Mode: index.html deja todo en 'denied' por defecto; al aceptar se concede.
const grantConsent = () => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted',
    });
  }
};

const CookieBanner = () => {
  return (
    <CookieConsent
      location="bottom"
      buttonText="ACCEPT"
      declineButtonText="DECLINE"
      enableDeclineButton
      cookieName="thespinearchive_cookie_consent"
      style={{
        background: '#111',
        color: '#fff',
        borderTop: '2px solid #b30000',
        fontSize: '12px',
        alignItems: 'center',
        fontFamily: 'sans-serif',
        zIndex: 99999
      }}
      buttonStyle={{
        backgroundColor: '#ffcc00',
        color: '#000',
        fontWeight: 'bold',
        borderRadius: '4px',
        padding: '8px 16px',
        fontSize: '10px',
        fontFamily: '"Press Start 2P", monospace',
        cursor: 'pointer'
      }}
      declineButtonStyle={{
        backgroundColor: '#333',
        color: '#fff',
        borderRadius: '4px',
        padding: '8px 16px',
        fontSize: '10px',
        fontFamily: '"Press Start 2P", monospace',
        cursor: 'pointer'
      }}
      expires={150}
      onAccept={grantConsent}
    >
      We use cookies to analyze site traffic (Google Analytics) and to show ads (Google AdSense).
      By accepting, you agree to our <a href="/privacy/" style={{ color: '#ffcc00' }}>privacy policy</a>.
    </CookieConsent>
  );
};

export default CookieBanner;