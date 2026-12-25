export type TextSegment = {
  text: string;
  accent?: boolean;
  break?: boolean;
};

export type TextGroup = {
  type: "word" | "space" | "break";
  text: string;
  accent?: boolean;
  startIndex: number;
};

/**
 * Chinese has no spaces, so a line may break after any character, with two exceptions: closing
 * punctuation stays with the two characters before it, so no line holds a single one, and the
 * first two characters of a clause stay together.
 */
const wordPattern =
  /[\u3400-\u9fff]{2}[、。，．：；！？）」』》】”’…—%]+|(?<=[、。，：；！？])[\u3400-\u9fff]{2}|[「『（《【“‘]*[\u3400-\u9fff\uf900-\ufaff][、。，．：；！？）」』》】”’…—%]*|[^\s\u3400-\u9fff\uf900-\ufaff「『（《【]+|[^\s]/g;

export function tokenizeText(segments: TextSegment[]): TextGroup[] {
  const groups: TextGroup[] = [];
  let index = 0;

  for (const segment of segments) {
    if (segment.break) {
      groups.push({ type: "break", text: "", accent: segment.accent, startIndex: index });
      continue;
    }

    const parts = segment.text.split(/(\s+)/);

    for (const part of parts) {
      if (!part) {
        continue;
      }

      const isSpace = /^\s+$/.test(part);
      for (const text of isSpace ? [part] : (part.match(wordPattern) ?? [part])) {
        groups.push({
          type: isSpace ? "space" : "word",
          text,
          accent: segment.accent,
          startIndex: index,
        });
        index += text.length;
      }
    }
  }

  return groups;
}

export function textFromSegments(segments: TextSegment[]) {
  return segments.map((segment) => (segment.break ? " " : segment.text)).join("");
}
