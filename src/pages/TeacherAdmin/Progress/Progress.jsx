import { Progress as ProgressBar } from '../../../components/UI/UI';
import './Progress.css';

export function Progress() {
  return <article className="card learning-progress">
    <h2>Aziz Rustamov</h2>
    <p>Ingliz tili A2 · 20 ta darsdan 13 tasi tugatilgan</p>
    <ProgressBar value={65} label="Aziz Rustamov progressi" />
    <small>Oxirgi mavzu: Present Simple</small>
  </article>;
}
