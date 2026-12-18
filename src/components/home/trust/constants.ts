/**
 * The {@link TRUST_FACTS} constant
 * @description The three money rules the home page repeats from About us, each with the keys of its name and sentence
 */
export const TRUST_FACTS = [
  { title: "about.ruleUnpaid", text: "about.ruleUnpaidText" },
  { title: "about.ruleSignatures", text: "about.ruleSignaturesText" },
  { title: "about.ruleAccount", text: "about.ruleAccountText" },
] as const;

/**
 * The {@link TRUST_PLACEHOLDER} constant
 * @description Where the legal line puts the KvK number
 */
export const TRUST_PLACEHOLDER = {
  KVK: "{kvk}",
} as const;
