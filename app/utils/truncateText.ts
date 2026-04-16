export const truncateText = (text: string, max = 20) => {
  return text.length > max ? text.slice(0, max) + "..." : text;
};