import { useAdmin } from '../../context/AdminContext';
import defaultLogo from '../../assets/mn-store-logo.svg';

export default function StoreLogo({ className }) {
  const { settings } = useAdmin();
  const src = settings.logoUrl || defaultLogo;

  return (
    <img
      key={src}
      src={src}
      alt={settings.storeName || 'MN Store'}
      className={className}
      onError={(event) => {
        if (event.currentTarget.getAttribute('src') !== defaultLogo) {
          event.currentTarget.src = defaultLogo;
        }
      }}
    />
  );
}
