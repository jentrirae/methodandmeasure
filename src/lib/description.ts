// Turns a listing draft's plain-text Description into blocks for the product page.
//   ALL CAPS line                -> heading (sentence case)
//   "LICENSE For use in ..."     -> heading "License" + paragraph "For use in ..."
//   "- item" / "  - item"        -> unordered list
//   "1. item"                    -> ordered list
//   anything else                -> paragraph (one per line, as the drafts separate paragraphs with blank lines)

export type Block =
	| { type: "heading"; text: string }
	| { type: "paragraph"; text: string }
	| { type: "ul"; items: string[] }
	| { type: "ol"; items: string[] };

// Words that stay capitalised when a heading is put in sentence case.
const KEEP_CASE: Record<string, string> = { pro: "Pro", basic: "Basic" };

function sentenceCase(caps: string): string {
	const words = caps.toLowerCase().split(" ").map((w) => KEEP_CASE[w] ?? w);
	const text = words.join(" ");
	return text.charAt(0).toUpperCase() + text.slice(1);
}

const HEADING_ONLY = /^[A-Z][A-Z ]*[A-Z]$/;
// A run of capitalised words, then normal text starting with a capital and a lower-case letter.
const HEADING_THEN_TEXT = /^([A-Z]{2,}(?: [A-Z]{2,})*) ([A-Z][a-z].*)$/;
const BULLET = /^\s*-\s+(.*)$/;
const NUMBERED = /^\s*\d+\.\s+(.*)$/;

export function parseDescription(source: string): Block[] {
	const blocks: Block[] = [];
	for (const raw of source.split("\n")) {
		const line = raw.trimEnd();
		if (!line.trim()) continue;

		const bullet = line.match(BULLET);
		const numbered = line.match(NUMBERED);
		const last = blocks[blocks.length - 1];

		if (bullet) {
			if (last?.type === "ul") last.items.push(bullet[1]);
			else blocks.push({ type: "ul", items: [bullet[1]] });
			continue;
		}
		if (numbered) {
			if (last?.type === "ol") last.items.push(numbered[1]);
			else blocks.push({ type: "ol", items: [numbered[1]] });
			continue;
		}
		if (HEADING_ONLY.test(line.trim())) {
			blocks.push({ type: "heading", text: sentenceCase(line.trim()) });
			continue;
		}
		const split = line.trim().match(HEADING_THEN_TEXT);
		if (split) {
			blocks.push({ type: "heading", text: sentenceCase(split[1]) });
			blocks.push({ type: "paragraph", text: split[2] });
			continue;
		}
		blocks.push({ type: "paragraph", text: line.trim() });
	}
	return blocks;
}

const EMAIL = /([\w.+-]+@[\w-]+\.[\w.]+[A-Za-z])/;

/** Splits text so email addresses can be rendered as mailto links. */
export function linkEmails(text: string): { text: string; email?: boolean }[] {
	return text
		.split(EMAIL)
		.filter(Boolean)
		.map((part) => (EMAIL.test(part) ? { text: part, email: true } : { text: part }));
}
