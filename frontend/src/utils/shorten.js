/**
 * Shortens a long string in the middle: "bafybeigdy…55fbzdi".
 * Short strings are returned untouched.
 */
export function shorten(text, head = 28, tail = 8) {
  if (text.length <= head + tail + 1) return text;
  return `${text.slice(0, head)}…${text.slice(-tail)}`;
}
