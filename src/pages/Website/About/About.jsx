import './About.css';


export function About() {
  return <section id="about" className="section tinted"><div className="container split"><div><h2>Learning Fest haqida</h2><p>Learning Fest repetitorlar, mustaqil o‘qituvchilar va o‘quv markazlariga onlayn ta’limni tashkil qilishga yordam beradi.</p></div><div className="faq"><h3>Ko‘p beriladigan savollar</h3><details><summary>Demo kabinetni qanday ochaman?</summary><p>Kirish sahifasidan kerakli rolni tanlang.</p></details><details><summary>Telefon orqali ishlatish mumkinmi?</summary><p>Ha. Sayt va kabinetlar kichik ekranlarga ham moslashadi.</p></details></div></div></section>;
}
