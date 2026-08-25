import { describe, expect, it } from "vitest";
import { getFitMessage } from "./fit";

describe("getFitMessage", () => {
  it("recommends a visual refresh for an appearance-led need", () => {
    expect(getFitMessage("look")).toEqual({
      title: "מתחילים מהמראה — אבל לא מניחים שהפתרון הוא רק קוסמטי.",
      detail: "בבדיקת התאמה נבחן את מצב החזיתות, הפרזול והגוף לפני שמחליטים על כיוון.",
    });
  });

  it("recommends a functional review for usability-led need", () => {
    expect(getFitMessage("function").title).toContain("השימוש");
  });
});
