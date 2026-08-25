"use client";

import { useEffect, useRef, useState } from "react";
import { storyStage, type StoryStage } from "@/lib/story";

const copy: Record<StoryStage, { eyebrow: string; title: string; body: string; count: string }> = {
  before: { eyebrow: "01 — המצב הקיים", title: "לא כל מטבח צריך להחליף.", body: "לפעמים הוא פשוט איבד את הקצב שלו: חזיתות עייפות, אור שטוח, פרטים שכבר לא עובדים יחד.", count: "01 / 04" },
  diagnose: { eyebrow: "02 — האבחון", title: "קודם מבינים מה נשאר.", body: "הגוף, החזיתות, הפרזול והפרטים נבחנים בנפרד. לא מניחים שהפתרון הוא להחליף הכול.", count: "02 / 04" },
  craft: { eyebrow: "03 — הדיוק", title: "משנים רק את מה שיוצר תוצאה.", body: "חומר חדש, מרווחים מדויקים, פרזול נכון ותאורה שמחזירה למטבח עומק וחיים.", count: "03 / 04" },
  after: { eyebrow: "04 — התוצאה", title: "לא מטבח חדש בכל מחיר.", body: "מטבח שמרגיש נכון — ומתחיל בהחלטה מדויקת לגבי מה באמת צריך להשתנות.", count: "04 / 04" },
};

export function TransformationStory() {
  const root = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const node = root.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const available = node.offsetHeight - window.innerHeight;
      setProgress(Math.min(1, Math.max(0, -rect.top / Math.max(1, available))));
    };
    update(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  const stage = storyStage(progress); const text = copy[stage];
  return <section ref={root} className="story" data-stage={stage} style={{ "--p": progress } as React.CSSProperties}>
    <div className="story-sticky wrap"><div className="story-copy"><p className="eyebrow">{text.eyebrow}</p><h2>{text.title}</h2><p>{text.body}</p><span className="story-count">{text.count}</span></div><div className="transform-kitchen" aria-label="הדמיית קונספט של תהליך חידוש מטבח" role="img"><span className="concept-label">הדמיית קונספט — לא פרויקט שבוצע</span><div className="scan"></div><div className="tk-wall"></div><div className="tk-window"><i></i><i></i></div><div className="tk-shelf"><b></b><b></b><b></b></div><div className="tk-upper"><i></i><i></i><i></i></div><div className="tk-counter"><b></b></div><div className="tk-lower"><i></i><i></i><i></i><i></i></div><div className="tk-light"></div><div className="after-message"><p>כך נראה כיוון אפשרי</p><a href="#fit">בדיקת התאמה <b>←</b></a></div></div><div className="story-rail"><i className={progress > .04 ? "on" : ""}></i><i className={progress > .3 ? "on" : ""}></i><i className={progress > .56 ? "on" : ""}></i><i className={progress > .82 ? "on" : ""}></i></div></div>
  </section>;
}
