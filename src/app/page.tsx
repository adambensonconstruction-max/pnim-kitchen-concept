"use client";

import { useState } from "react";
import { TransformationStory } from "@/components/TransformationStory";

const projects = [
  { image: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1600&q=88", title: "אור, חומר, קצב", text: "חידוש שמתחיל במה שחשוב להשאיר — ומדייק את מה שכבר לא עובד." },
  { image: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1600&q=88", title: "חזיתות עם נוכחות", text: "מרקם, גוון ופרטים שמחזירים למטבח תחושה של מקום חדש." },
  { image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=88", title: "הבית נשאר בבית", text: "פחות פירוק. יותר החלטות נכונות. תהליך שמכבד את השגרה שלכם." },
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  return <main className="premium-site">
    <header className="site-header"><a className="wordmark" href="#top">פְּנִים<span>חידוש מטבחים מדויק</span></a><nav className={menu ? "open" : ""}><a href="#story">הגישה שלנו</a><a href="#details">הפרטים</a><a href="#contact">יצירת קשר</a></nav><a className="header-cta" href="#contact">בדיקת התאמה <b>↙</b></a><button className="menu" onClick={()=>setMenu(!menu)} aria-label="תפריט">{menu ? "×" : "≡"}</button></header>

    <section id="top" className="premium-hero"><img src="https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=2200&q=90" alt="צילום אווירה של מטבח מודרני"/><div className="hero-shade"></div><div className="hero-copy"><p>חידוש מטבחים — ישראל</p><h1>לפני שמחליפים<br/><em>הכול.</em></h1><div><span>01</span><p>יש מטבחים שלא צריכים להיעלם.<br/>הם צריכים לקבל פנים חדשות.</p></div></div><a href="#story" className="scroll-cue">גלו את התהליך <span>↓</span></a><small className="image-credit">צילום אווירה להמחשה — לא פרויקט שבוצע</small></section>

    <section className="manifesto"><div><p className="overline">לא עוד שיפוץ</p><h2>אנחנו לא מתחילים<br/>ממה שצריך <em>להחליף.</em></h2></div><p className="manifesto-text">אנחנו מתחילים ממה שהמטבח שלכם יכול להיות. גוף המטבח, אור היום, האופן שבו הדלת נפתחת והתחושה בבית — ורק אז בוחרים מה באמת נכון לשנות.</p></section>

    <TransformationStory />

    <section id="details" className="gallery-intro"><p className="overline">הבדל שרואים מקרוב</p><h2>החומר לא<br/>מסתיר את הסיפור.<br/><em>הוא מספר אותו.</em></h2></section>
    <section className="project-grid">{projects.map((project,index)=><article key={project.title} className={index===0?"project featured":"project"}><img src={project.image} alt="צילום אווירה להמחשה"/><div><span>0{index+1}</span><h3>{project.title}</h3><p>{project.text}</p></div><small>צילום אווירה להמחשה</small></article>)}</section>

    <section className="principles"><p className="overline">איך מקבלים החלטה נכונה</p><div className="principle-row"><span>01</span><h3>מזהים מה טוב<br/>במטבח הקיים.</h3><p>לא כל סימן של זמן הוא סיבה לפרק. הגוף, הקווים והחלל קובעים מה שווה לשמור.</p></div><div className="principle-row"><span>02</span><h3>מבדילים בין<br/>מראה לפונקציה.</h3><p>חזיתות, פרזול, אחסון, תאורה ופרטים קטנים לא פותרים את אותה בעיה.</p></div><div className="principle-row"><span>03</span><h3>בונים שינוי<br/>שמרגיש שלם.</h3><p>התוצאה צריכה להיראות נכון, להרגיש נכון ולעבוד נכון — לא רק לצאת טוב בתמונה.</p></div></section>

    <section id="contact" className="contact-stage"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90" alt="צילום אווירה של מטבח מואר"/><div><p className="overline">הצעד הראשון</p><h2>בואו נבין מה<br/><em>נכון למטבח שלכם.</em></h2><p>בדיקת התאמה קצרה היא המקום להתחיל — לפני החלטה, לפני הצעה ולפני שמחליפים הכול.</p><a href="mailto:hello@pnimgroup.co.il?subject=בדיקת התאמה" className="big-cta">בדיקת התאמה <b>←</b></a></div><small>הדמיית מותג. פרטי הקשר יוגדרו לפני השקה מסחרית.</small></section>
    <footer><a className="wordmark" href="#top">פְּנִים<span>חידוש מטבחים מדויק</span></a><p>Concept site · 2026</p></footer>
  </main>;
}
