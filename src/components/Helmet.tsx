import { Helmet as ReactHelmet } from 'react-helmet-async';

interface HelmetProps {
  title: string;
  description?: string;
  keywords?: string;
}

export default function Helmet({ title, description, keywords }: HelmetProps) {
  return (
    <ReactHelmet>
      <title>{title} | Balaji HR Solutions</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
    </ReactHelmet>
  );
}
