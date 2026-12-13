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
      groups.push({
        type: isSpace ? "space" : "word",
        text: part,
        accent: segment.accent,
        startIndex: index,
      });
      index += part.length;
    }
  }

  return groups;
}

export function textFromSegments(segments: TextSegment[]) {
  return segments.map((segment) => (segment.break ? " " : segment.text)).join("");
}
