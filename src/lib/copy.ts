import { LINKS } from "@/data/site";

/**
 * Copies text and opens LinkedIn in a new tab.
 * Returns false when the browser does not allow copying.
 */
export async function copyAndOpenLinkedIn(text: string): Promise<boolean> {
  if (!navigator.clipboard) return false;
  const tab = window.open(LINKS.linkedin, "_blank");
  if (tab) tab.opener = null;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
