// Helper function: "x1,y1,x2,y2,..." → "x1,y1 x2,y2 ..."
const coordsToPoints = (coords: string) =>
  coords
    .split(",")
    .map((c) => c.trim())
    .reduce<string[]>((acc, cur, i) => {
      if (i % 2 === 0) acc.push(cur + ",");
      else acc[acc.length - 1] += cur;
      return acc;
    }, [])
    .join(" ");

import {
  sanitizeInput,
  isValidContent,
  isValidEmail,
  validateContactForm,
} from "./validation";

export default coordsToPoints;

export { sanitizeInput, isValidContent, isValidEmail, validateContactForm };
