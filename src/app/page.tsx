"use client";

import { useState } from "react";
import { getFitMessage, type FitNeed } from "@/lib/fit";
import { TransformationStory } from "@/components/TransformationStory";

const needs: { id: FitNeed; label: string; note: string }[] = [
  { id: "look", label: "המראה", note: "חזיתות, צבע, ידיות או תחושה מיושנת" },
  { id: "function", label: "השימוש", note: "דלתות, מגירות, אחסון או נוחות" },
  { id: "planning", label: "ההחלטה", note: "לפני מעבר, שיפוץ או רכישת מטבח חדש" },
];

const faqs = [
  ["האם צריך להחליף את כל המטבח?", "לא תמיד. בודקים קודם את מצב הגוף, החזיתות, הפרזול והצרכים בבית. לפעמים שדרוג מדויק הוא הבחירה הנכונה; לפעמים נמליץ לא להמשיך במסלול הזה."],
  ["מה בודקים לפני שמתקדמים?", "מצב החזיתות והגופים, סימני רטיבות, יישור, פרזול, מגבלות שימוש והיקף השינוי המבוקש."],
  ["אפשר להתחיל גם אם עדיין לא החלטנו?", "כן. מטרת בדיקת ההתאמה היא לעשות סדר לפני החלטה — לא ללחוץ עליכם לבחור פתרון."],
];

export default function Home() {
  const [need, setNeed] = useState<FitNeed>("look");
  const [open, setOpen] = useState(0);
  const recommendation = getFitMessage(need);

  return <main>
    <header className="nav wrap"><a className="brand" href="#top" aria-label="פנים, דף הבית"><span>פְּנִים</span><small>חידוש מטבחים מדויק</small></a><nav><a href="#method">איך זה עובד</a><a href="#questions">שאלות נפוצות</a></nav><a className="button button-small" href="#fit">בדיקת התאמה</a></header>

    <section id="top" className="hero wrap">
      <div className="hero-copy"><p className="eyebrow">התחלה טובה היא אבחון נכון</p><h1>לא מחליפים מטבח.<br/><em>מחזירים לו פנים.</em></h1><p className="intro">לפני שמפרקים הכול, בודקים מה באמת צריך להשתנות — ובוחרים את רמת השדרוג שנכונה למטבח, לבית ולתקציב.</p><div className="actions"><a className="button" href="#fit">בדיקת התאמה לשדרוג המטבח <b>←</b></a><a className="text-link" href="#method">כך מתחילים <span>↙</span></a></div><p className="micro">כמה שאלות קצרות כדי להבין אם שיחת התאמה רלוונטית לשלב שלכם.</p></div>
      <div className="hero-art" role="img" aria-label="הדמיית מטבח מודרני להמחשה בלבד"><div className="art-tag">הדמיה להמחשה בלבד</div><div className="sun"></div><div className="wall"></div><div className="shelf"><i></i><i></i><i></i></div><div className="cabinet top-cabinet"><span></span><span></span></div><div className="counter"><div className="vase"></div><div className="board"></div></div><div className="cabinet base-cabinet"><span></span><span></span><span></span></div></div>
    </section>

    <TransformationStory />

    <section className="statement"><div className="wrap"><p>מטבח קיים הוא לא בעיה שצריך למחוק.<br/><strong>הוא נקודת התחלה שצריך להבין.</strong></p></div></section>

    <section id="fit" className="fit wrap"><div className="section-kicker">בדיקת כיוון</div><div className="fit-grid"><div><h2>מה הכי חשוב<br/>לפתור עכשיו?</h2><p>התשובה לא מחליטה בשבילכם. היא רק עוזרת לנו להתחיל מהשאלה הנכונה.</p></div><div className="picker">{needs.map((item) => <button key={item.id} onClick={() => setNeed(item.id)} className={need === item.id ? "choice active" : "choice"}><span>{item.label}</span><small>{item.note}</small><b>↙</b></button>)}<div className="recommendation"><p className="eyebrow">הכיוון הנכון להתחלה</p><h3>{recommendation.title}</h3><p>{recommendation.detail}</p><a className="text-link" href="#contact">להתחיל בדיקת התאמה <span>←</span></a></div></div></div></section>

    <section id="method" className="method wrap"><div className="method-intro"><p className="section-kicker">תהליך שקוף</p><h2>פחות ניחושים.<br/>יותר החלטות נכונות.</h2></div><ol>{[["01","מכירים את המטבח","כמה שאלות קצרות עוזרות להבין מה קיים, מה מפריע ומה חשוב לכם."],["02","בודקים התאמה","לא כל מטבח מתאים לאותו פתרון. מצב הגוף והפרטים קובעים."],["03","בוחרים כיוון","מבינים מה כדאי לבחון: רענון, חזיתות, פרזול או שינוי רחב יותר."],["04","מתקדמים רק כשנכון","הצעד הבא מוגדר בצורה ברורה, בלי הבטחות שלא נבדקו."]].map(([n,t,d])=><li key={n}><b>{n}</b><h3>{t}</h3><p>{d}</p></li>)}</ol></section>

    <section className="materials"><div className="wrap materials-grid"><div><p className="section-kicker">חומר, אור, פרט</p><h2>התוצאה היא לא רק צבע חדש.</h2><p>חזיתות, קנטים, ידיות, פרזול ותאורה עובדים יחד. הבחירה המדויקת מתחילה במה שרואים — וממשיכה במה שמרגישים בכל פתיחה וסגירה.</p></div><div className="swatches" aria-label="דוגמאות חומרים קונספטואליות"><div className="swatch stone"><span>אבן חמה</span></div><div className="swatch wood"><span>עץ מעושן</span></div><div className="swatch clay"><span>חמרה מאופקת</span></div><small>דוגמת צבע וחומר להמחשה בלבד. ההתאמה הסופית נבדקת מול דוגמית אמיתית.</small></div></div></section>

    <section id="questions" className="faq wrap"><div><p className="section-kicker">לפני שמתחילים</p><h2>שאלות שכדאי לשאול.</h2></div><div>{faqs.map(([q,a], index)=><div className="faq-item" key={q}><button aria-expanded={open===index} onClick={()=>setOpen(index)}><span>{q}</span><b>{open===index ? "−" : "+"}</b></button>{open===index&&<p>{a}</p>}</div>)}</div></section>

    <section id="contact" className="closing wrap"><p className="eyebrow">לא חייבים להחליט עכשיו</p><h2>רוצים להבין מה<br/><em>מתאים למטבח שלכם?</em></h2><p>נשאל כמה שאלות כדי להבין אם שיחת התאמה היא הצעד הנכון.</p><a className="button light" href="mailto:hello@pnimgroup.co.il?subject=בדיקת התאמה למטבח">בדיקת התאמה לשדרוג המטבח <b>←</b></a><small>דוגמת אתר קונספט. שם המותג, פרטי הקשר והזמינות טרם אומתו לפרסום.</small></section>

    <footer className="wrap"><div className="brand"><span>פְּנִים</span><small>חידוש מטבחים מדויק</small></div><p>קונספט מותג ואתר — אוגוסט 2026</p></footer>
  </main>;
}
