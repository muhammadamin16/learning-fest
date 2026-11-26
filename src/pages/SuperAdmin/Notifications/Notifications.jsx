import { useLocale } from '../../../features/locale/Locale';
import './Notifications.css';
import { RecordManager } from '../../../components/RecordManager/RecordManager';

const fields = [
  ['name', 'O‘qituvchi'], ['plan', 'Tarif'], ['action', 'Amal'], ['date', 'Sana', 'date'],
  ['status', 'Holat', ['Yangi', 'Ko‘rib chiqildi', 'Rad etildi']],
];

export function Notifications() {
  const { t } = useLocale();
  return <section className="admin-notifications">
    <h2>{t('Obuna so‘rovlari')}</h2>
    <RecordManager collection="subscription-requests" fields={fields} allowAdd={false} />
  </section>;
}
