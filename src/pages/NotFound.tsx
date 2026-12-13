import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n';

export function NotFound() {
  const { t, to } = useI18n();
  return (
    <div className="wrap py-28 text-center lg:py-44">
      <h1 className="display">{t.notFound.title}</h1>
      <p className="lead mt-6">{t.notFound.text}</p>
      <Link to={to('/')} className="btn mt-10">{t.notFound.back}</Link>
    </div>
  );
}
