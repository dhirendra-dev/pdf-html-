import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as ChevronLeft } from "../_libs/lucide-react.mjs";
import { d as isGrade, f as isSubject, r as Route$1, s as chaptersFor, u as getSubject } from "./router-CRcuYtYe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/c._grade._subject-DBJk7FG2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SubjectPage() {
	const { grade, subject } = Route$1.useParams();
	const meta = isSubject(subject) ? getSubject(subject) : void 0;
	const valid = isGrade(grade) && isSubject(subject) && Boolean(meta);
	const [query, setQuery] = (0, import_react.useState)("");
	const chapters = valid && isGrade(grade) && isSubject(subject) ? chaptersFor(grade, subject) : [];
	const shown = (0, import_react.useMemo)(() => {
		const needle = query.trim().toLowerCase();
		if (!needle) return chapters;
		return chapters.filter((chapter) => `${chapter.title} ${chapter.part} ${chapter.points.join(" ")}`.toLowerCase().includes(needle));
	}, [chapters, query]);
	if (!valid || !meta || !isGrade(grade) || !isSubject(subject)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-5 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl",
			children: "This subject is not on the shelf."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			className: "mt-4 inline-block text-pen",
			children: "Back to the library"
		})]
	});
	let part = "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen w-full max-w-3xl px-5 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "inline-flex min-h-11 items-center gap-1 text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
					"aria-hidden": "true",
					className: "size-5"
				}), "Library"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm tracking-widest text-pen uppercase",
				children: ["Class ", grade]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-ink",
				children: meta.label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted",
				children: meta.line
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-6 block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Search chapters"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (event) => setQuery(event.target.value),
					placeholder: "Search chapters",
					className: "min-h-11 w-full border border-line bg-sheet px-3 text-ink"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 border-t border-line",
				children: shown.map((chapter, index) => {
					const showPart = chapter.part !== part;
					part = chapter.part;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterRow, {
						chapter,
						grade,
						subject,
						index: chapters.findIndex((item) => item.slug === chapter.slug),
						showPart: showPart || index === 0
					}, chapter.slug);
				})
			}),
			shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-ink",
				children: "No chapter matches that."
			}) : null
		]
	});
}
function ChapterRow({ chapter, grade, subject, index, showPart }) {
	const number = String(index + 1).padStart(2, "0");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "border-b border-line",
		children: [showPart ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "pt-4 text-sm tracking-widest text-muted uppercase",
			children: chapter.part
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/read/$grade/$subject/$slug",
			params: {
				grade,
				subject,
				slug: chapter.slug
			},
			className: "flex min-h-16 items-baseline gap-4 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-8 shrink-0 tabular-nums text-muted",
				children: number
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-lg text-ink",
					children: chapter.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-sm text-muted",
					children: chapter.points[0]
				})]
			})]
		})]
	});
}
//#endregion
export { SubjectPage as component };
