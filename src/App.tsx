import { useEffect } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LangProvider, langs, type Lang } from './lib/i18n';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Privacy } from './pages/Privacy';
import { ProductPage, Products } from './pages/Products';
import { Services } from './pages/Services';

/** "/" — send the visitor to the language they used last (Russian by default). */
function Root() {
  const navigate = useNavigate();
  useEffect(() => {
    let lang: Lang = 'ru';
    try { if (localStorage.getItem('lang') === 'en') lang = 'en'; } catch { /* storage unavailable */ }
    navigate(`/${lang}/`, { replace: true });
  }, [navigate]);
  return null;
}

const shell = (lang: Lang) => <LangProvider value={lang}><Layout /></LangProvider>;

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Root />} />
      {langs.map((lang) => (
        <Route key={lang} path={`/${lang}`} element={shell(lang)}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductPage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      ))}
      <Route path="*" element={shell('ru')}><Route path="*" element={<NotFound />} /></Route>
    </Routes>
  );
}
