import { Helmet as ReactHelmet } from 'react-helmet-async';
import { useSettings } from '../context/SettingsContext';

interface HelmetProps {
  title: string;
  description?: string;
  keywords?: string;
}

export default function Helmet({ title, description, keywords }: HelmetProps) {
  const { settings } = useSettings();
  
  const displayTitle = title || settings.metaTitle || settings.websiteName;
  const displayDesc = description || settings.metaDescription || settings.websiteTagline;
  const displayKeywords = keywords || settings.metaKeywords;

  return (
    <ReactHelmet>
      <title>{displayTitle} | {settings.websiteName}</title>
      {displayDesc && <meta name="description" content={displayDesc} />}
      {displayKeywords && <meta name="keywords" content={displayKeywords} />}
    </ReactHelmet>
  );
}
