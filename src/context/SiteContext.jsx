import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { publicApi } from '../services/api';

const SiteContext = createContext(null);

const fallbackCompany = {
  name: { en: 'Tawakkal Engineering', ur: 'توکل انجینئرنگ' },
  tagline: {
    en: 'Building Infrastructure. Powering Progress.',
    ur: 'تعمیر و ترقی کے لیے قابلِ اعتماد انجینئرنگ',
  },
  heroTitlePrimary: { en: 'Building', ur: 'پائیدار تعمیرات' },
  heroTitleAccent: { en: 'Beyond.', ur: 'روشن مستقبل۔' },
  heroSubtitle: {
    en: 'Civil construction, petrol pump development & calibration, electrical engineering, and solar energy solutions across Karachi, Pakistan.',
    ur: 'کراچی، پاکستان میں سول تعمیرات، پیٹرول پمپ کی تعمیر و کیلیبریشن، الیکٹریکل انجینئرنگ اور سولر انرجی کے جامع حل۔',
  },
  aboutStatement: {
    en: 'The engineering discipline of constructing resilient structures, precision fuel stations, reliable electrical systems, and clean solar power for Karachi’s commercial and residential growth.',
    ur: 'کراچی کی کمرشل اور رہائشی ترقی کے لیے پائیدار عمارتوں، معیاری پیٹرول پمپس، قابلِ اعتماد الیکٹریکل نظام اور کلین سولر انرجی کی تعمیر و فراہمی۔',
  },
};

const fallbackSettings = {
  phone: '+92 300 0000000',
  whatsapp: '+92 300 0000000',
  email: 'info@tawakkalengineering.pk',
  address: { en: 'Karachi, Sindh, Pakistan', ur: 'کراچی، سندھ، پاکستان' },
  city: { en: 'Karachi, Pakistan', ur: 'کراچی، پاکستان' },
  workingHours: { en: 'Mon – Sat: 9:00 AM – 6:00 PM', ur: 'پیر تا ہفتہ: صبح 9:00 تا شام 6:00' },
  enableUrdu: true,
};

export function SiteProvider({ children }) {
  const [company, setCompany] = useState(fallbackCompany);
  const [settings, setSettings] = useState(fallbackSettings);
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const [companyData, settingsData, servicesData, projectsData, teamData] =
        await Promise.all([
          publicApi.getCompany().catch(() => fallbackCompany),
          publicApi.getSettings().catch(() => fallbackSettings),
          publicApi.getServices().catch(() => []),
          publicApi.getProjects().catch(() => []),
          publicApi.getTeam().catch(() => []),
        ]);
      setCompany(companyData || fallbackCompany);
      setSettings(settingsData || fallbackSettings);
      setServices(Array.isArray(servicesData) ? servicesData : []);
      setProjects(Array.isArray(projectsData) ? projectsData : []);
      setTeam(Array.isArray(teamData) ? teamData : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider
      value={{
        company,
        settings,
        services,
        projects,
        team,
        loading,
        refreshSiteData,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
