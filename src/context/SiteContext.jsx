import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  SITE_COMPANY,
  SITE_GALLERY,
  SITE_PROJECTS,
  SITE_SERVICES,
  SITE_SETTINGS,
  SITE_TEAM,
} from '../data/siteData';
import { fetchSiteContentFromFirestore } from '../services/firestoreService';

const SiteContext = createContext(null);

const INITIAL_SITE_STATE = {
  company: SITE_COMPANY,
  settings: SITE_SETTINGS,
  services: SITE_SERVICES,
  projects: SITE_PROJECTS,
  team: SITE_TEAM,
  gallery: SITE_GALLERY,
  loading: false,
  syncedFromFirestore: false,
};

export function SiteProvider({ children }) {
  const [siteState, setSiteState] = useState(INITIAL_SITE_STATE);

  const refreshSiteData = useCallback(async () => {
    const remote = await fetchSiteContentFromFirestore();
    if (!remote) return;

    setSiteState((prev) => ({
      company: remote.company ? { ...prev.company, ...remote.company } : prev.company,
      settings: remote.settings ? { ...prev.settings, ...remote.settings } : prev.settings,
      services: remote.services?.length ? remote.services : prev.services,
      projects: remote.projects?.length ? remote.projects : prev.projects,
      team: remote.team?.length ? remote.team : prev.team,
      gallery: remote.gallery?.length ? remote.gallery : prev.gallery,
      loading: false,
      syncedFromFirestore: Boolean(
        remote.gallery?.length || remote.projects?.length || remote.services?.length
      ),
    }));
  }, []);

  useEffect(() => {
    let active = true;
    fetchSiteContentFromFirestore().then((remote) => {
      if (!active || !remote) return;
      setSiteState((prev) => ({
        company: remote.company ? { ...prev.company, ...remote.company } : prev.company,
        settings: remote.settings ? { ...prev.settings, ...remote.settings } : prev.settings,
        services: remote.services?.length ? remote.services : prev.services,
        projects: remote.projects?.length ? remote.projects : prev.projects,
        team: remote.team?.length ? remote.team : prev.team,
        gallery: remote.gallery?.length ? remote.gallery : prev.gallery,
        loading: false,
        syncedFromFirestore: Boolean(
          remote.gallery?.length || remote.projects?.length || remote.services?.length
        ),
      }));
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteContext.Provider value={{ ...siteState, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
