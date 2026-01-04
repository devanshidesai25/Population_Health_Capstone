import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Header/header.js';
import '../CompletedSurvey/complete.css';

export default function CompletedSurvey() {
  const navigate = useNavigate();

  // This function is called when the "Generate QR Codes" button is clicked
  // It navigates to the QR code generation page.
  // The QR codes are generated based on the referral codes passed in the state.
  const handleGenerateQrCodes = () => {
    navigate('/qrcode'); 
  };

  return (
    <div className="completed-survey-page">
      <Header />
      <div className="completed-survey-container">
        <h2>
          Thank you for your time, <br />
          and distribute gift cards.
        </h2>
        <button className="generate-btn" onClick={handleGenerateQrCodes}>
          Generate QR Codes
        </button>
      </div>
    </div>
  );
}
