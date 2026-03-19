import React from 'react';
import { Routes, Route, BrowserRouter, Navigate } from 'react-router-dom';

import Landing from './pages/Landing';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import TermsOfService from './pages/TermsOfService.jsx';
import CookiePolicy from './pages/CookiePolicy.jsx';
import { AppRoute } from './types';

import { Toaster } from 'react-hot-toast';
import CookieConsentBanner from './Components/CookieConsentBanner';

const NavigateProvider = () => {
  return (
    <>
      <Toaster position="top-right" />
      <CookieConsentBanner />
      <Routes>
        <Route path={AppRoute.LANDING} element={<Landing />} />
        <Route path={AppRoute.PRIVACY_POLICY} element={<PrivacyPolicy />} />
        <Route path={AppRoute.TERMS_OF_SERVICE} element={<TermsOfService />} />
        <Route path={AppRoute.COOKIE_POLICY} element={<CookiePolicy />} />
        
        {/* Catch All */}
        <Route path="*" element={<Navigate to={AppRoute.LANDING} replace />} />
      </Routes>
    </>
  );
};

export default NavigateProvider;