// Dependencies
import { LEGAL } from "../../../site/constants";
import { TRUST_PLACEHOLDER } from "./constants";

/**
 * The {@link fillTrustLegal} helper
 * @description Puts the KvK number into the legal line of How we work
 * @param {string} template - The legal line with its placeholder
 * @returns {string} The line with the number
 */
export function fillTrustLegal(template: string): string {
  return template.replace(TRUST_PLACEHOLDER.KVK, LEGAL.KVK_NUMBER);
}
