export function truncateText(text, max = 100) {
  if (text == null) return '';
  const str = String(text);
  if (str.length <= max) return str;
  return str.slice(0, max).trimEnd() + '...';
}

export default truncateText;
