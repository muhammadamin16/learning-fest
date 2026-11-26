import './Footer.css';
import { Brand } from '../../../components/UI/UI';

export function Footer({ jump }) {
  return <footer className="site-footer"><div className="container"><Brand /><span>© {new Date().getFullYear()} Learning Fest</span><button onClick={() => jump('top')}>Yuqoriga ↑</button></div></footer>;
}
