import './PageState.css';
import { Component } from 'react';
import { useLocale } from '../../features/locale/Locale';

export function PageLoading() {
  const { t } = useLocale();
  return <section className="card page-state" role="status" aria-busy="true"><p>{t('Yuklanmoqda…')}</p><div className="skeleton-line" /><div className="skeleton-line" /></section>;
}

function PageFailure() {
  const { t } = useLocale();
  return <section className="card page-state" role="alert">
    <h2>{t('Sahifani ochib bo‘lmadi')}</h2>
    <button className="button primary" type="button" onClick={() => window.location.reload()}>{t('Qayta yuklash')}</button>
  </section>;
}

export class PageBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() { return { failed: true }; }

  render() { return this.state.failed ? <PageFailure /> : this.props.children; }
}
