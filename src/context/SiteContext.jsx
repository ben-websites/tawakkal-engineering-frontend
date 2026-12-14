import { createContext, useContext } from 'react';
import {
  SITE_COMPANY,
  SITE_GALLERY,
  SITE_PROJECTS,
  SITE_SERVICES,
  SITE_SETTINGS,
  SITE_TEAM,
} from '../data/siteData';

const SiteContext = createContext(null);

const SITE_VALUE = {
  company: SITE_COMPANY,
  settings: SITE_SETTINGS,
  services: SITE_SERVICES,
  projects: SITE_PROJECTS,
  team: SITE_TEAM,
  gallery: SITE_GALLERY,
  loading: false,
};

export function SiteProvider({ children }) {
  return <SiteContext.Provider value={SITE_VALUE}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
