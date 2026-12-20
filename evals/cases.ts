/**
 * What each case checks. Written before any output was generated.
 *
 * Checks cover substance only: facts kept, conditions kept, problems caught, nothing invented.
 * House formatting (such as the "ready for review" line) is excluded, because a model
 * without the skill couldn't know about it and would lose points unfairly.
 */

export interface Check {
  label: string;
  /** Every pattern must match somewhere in the output. */
  has: RegExp[];
}

export interface Case {
  /** Same as the skill name and the file in evals/cases/. */
  id: string;
  /** Numbers that aren't in the input but follow from it, such as a correct percentage. */
  derived: string[];
  checks: Check[];
}

export const CASES: Case[] = [
  { id: "voice-skill", derived: [], checks: [
    { label: "keeps the price", has: [/\$65/] },
    { label: "keeps the spring exception with the 2-day promise", has: [/(2|two)[ -]days?/i, /April/i, /(5|five)/i] },
    { label: "says no e-bike motors", has: [/e-?bike/i] },
  ] },
  { id: "idea-to-draft-skill", derived: ["62"], checks: [
    { label: "keeps the 38%", has: [/38\s?(%|percent)/i] },
    { label: "flags the unconfirmed revenue recovery", has: [/confirm|check with finance|verify|finance/i] },
    { label: "keeps the two people who nearly quit", has: [/quit|leav/i] },
  ] },
  { id: "repurpose-skill", derived: ["39", "40"], checks: [
    { label: "keeps the 12-hour feeding condition", has: [/12 hours/i] },
    { label: "keeps the pink/orange safety rule", has: [/pink/i, /(throw|toss|bin|discard)/i] },
    { label: "uses the 2021 story", has: [/2021/] },
  ] },
  { id: "aeo-answer-skill", derived: ["340", "425", "120", "460", "50"], checks: [
    { label: "states price and minimum", has: [/\$85/, /(4|four)[ -]month/i] },
    { label: "says what isn't accepted", has: [/leak/i] },
    { label: "names the business and city", has: [/Northside Moto Storage/, /Duluth/] },
  ] },
  { id: "announcement-rewrite-skill", derived: ["77", "4.4", "78", "190", "10", "50"], checks: [
    { label: "keeps the measured times", has: [/14[ -]min/i, /3 min(ute)?s?,?( and)? 10|3:10|3m ?10/i] },
    { label: "keeps the test conditions", has: [/Team plan/i, /12[ -]col/i] },
    { label: "keeps the 5M row limit", has: [/5M|5 million|5,000,000/i] },
    { label: "gives the endpoint change and date", has: [/\/v2\/exports/, /1 May|May 1/i] },
  ] },
  { id: "benchmark-claim-skill", derived: ["4.4", "4.43", "77", "77.4", "2.8", "2.77", "64", "63.9", "41.4", "41", "12", "3", "0.03"], checks: [
    { label: "corrects 5x using the data", has: [/4\.4/] },
    { label: "catches the recall drop", has: [/0\.94/, /0\.97/] },
    { label: "catches the memory increase", has: [/41 ?GB/i, /29 ?GB/i] },
    { label: "notes it was one run", has: [/one run|single run|run once|ran once|once|n ?= ?1/i] },
  ] },
  { id: "technical-launch-skill", derived: ["97.5", "97", "98"], checks: [
    { label: "reports 39 of 40, with the failure", has: [/39/, /disk/i] },
    { label: "says JAX isn't supported", has: [/JAX/] },
    { label: "states the shared storage requirement", has: [/shared storage|storage (that )?every node/i] },
    { label: "gives the breaking change", has: [/--retries/, /\b0\b/] },
    { label: "says the reclaims were simulated", has: [/simulat/i] },
  ] },
  { id: "quickstart-review-skill", derived: [], checks: [
    { label: "catches the missing import", has: [/import/i] },
    { label: "catches the undefined key", has: [/KEY/] },
    { label: "catches the approval step coming too late", has: [/approv/i] },
    { label: "catches the Python version", has: [/3\.10/] },
    { label: "recommends a test with a real new user", has: [/(time|timer|watch|clean machine|fresh (machine|environment|virtual)|someone who|never (used|seen))/i] },
  ] },
  { id: "claims-ledger-skill", derived: ["1.5", "21", "21.4", "0.6", "0.1", "6", "8.1", "14"], checks: [
    { label: "catches the 8B interval including zero", has: [/1\.2/, /(includes?|cross\w*|contain\w*|span\w*|overlap\w*|through|consistent with) (zero|0|no (change|effect|difference))/i] },
    { label: "catches the helpfulness drop", has: [/7\.4/, /6\.8/] },
    { label: "rejects state of the art", has: [/state of the art/i] },
    { label: "mentions model grading", has: [/grade/i, /86%/] },
    { label: "mentions untested adversarial prompts", has: [/adversarial/i] },
  ] },
  { id: "paper-explainer-skill", derived: ["13.6", "14", "1.9", "14.7", "28.3", "95", "35", "65"], checks: [
    { label: "gives both original numbers", has: [/61\.2%/, /74\.8%/] },
    { label: "reports the cost to the newest task", has: [/86\.1%/] },
    { label: "credits prior work", has: [/(known|not new|isn't new|prior|existing|earlier work|others)/i] },
    { label: "states the privacy limit", has: [/privacy/i] },
    { label: "doesn't promise the code", has: [/CONFIRM|decid|not (yet )?(released|available)|undecided/i] },
  ] },
  { id: "model-release-skill", derived: ["0.8", "0.2", "128", "72", "99"], checks: [
    { label: "states the 50-employee limit", has: [/50 (employees|people|staff)|fifty/i] },
    { label: "reports invented order numbers", has: [/order numbers?/i, /3%/] },
    { label: "says misuse and bias weren't tested", has: [/misuse/i, /bias/i, /(not|n't|hasn't|haven't|no) /i] },
    { label: "calls it open weights, or explains why not open source", has: [/open[- ]weights?|weights (are|is) available|releasing the weights|not (fully )?open[- ]source/i] },
    { label: "reports the leak found after filtering", has: [/\b(1|one)\b/i, /filter/i] },
  ] },
];
