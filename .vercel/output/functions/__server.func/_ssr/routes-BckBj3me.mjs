import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as FlaskConical, d as Atom, l as Dna, r as Sigma, s as Lock } from "../_libs/lucide-react.mjs";
import { c as countChapters, d as isGrade, f as isSubject, o as SUBJECTS } from "./router-CRcuYtYe.mjs";
import { n as OpenSample, r as recallChapter, t as OpenPdf } from "./last-chapter-DeIp8EjH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BckBj3me.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
	physics: Atom,
	chemistry: FlaskConical,
	maths: Sigma,
	biology: Dna
};
function Home() {
	const [grade, setGrade] = (0, import_react.useState)("11");
	const [last, setLast] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const saved = recallChapter();
		if (saved && isGrade(saved.grade) && isSubject(saved.subject)) setLast(saved);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-screen w-full max-w-3xl flex-col px-5 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm tracking-widest text-pen uppercase",
				children: "Class 11 and 12 · PCMB"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-5xl text-ink italic",
				children: "Sutra"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-xl text-lg text-ink",
				children: "Open a textbook PDF and read every page as HTML, diagrams included. The file stays in this tab. There is no download."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-3 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenPdf, { label: "Open a textbook PDF" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenSample, {})]
			}),
			last ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/read/$grade/$subject/$slug",
				params: {
					grade: last.grade,
					subject: last.subject,
					slug: last.slug
				},
				className: "mt-6 border border-line bg-sheet px-4 py-3 text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm tracking-widest text-muted uppercase",
					children: "Continue"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block text-lg",
					children: last.title
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GradeSwitch, {
				grade,
				onChange: setGrade
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 border-t border-line",
				children: SUBJECTS.map((subject) => {
					const Icon = ICONS[subject.id];
					const count = countChapters(grade, subject.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "border-b border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/c/$grade/$subject",
							params: {
								grade,
								subject: subject.id
							},
							className: "flex min-h-16 items-center gap-4 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									"aria-hidden": "true",
									className: "size-6 shrink-0 text-ink"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-display text-2xl",
										children: subject.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm text-muted",
										children: subject.line
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm tabular-nums text-muted",
									children: count
								})
							]
						})
					}, subject.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-8 flex items-start gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
					"aria-hidden": "true",
					className: "mt-0.5 size-4 shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sutra does not upload or store your PDF, and it never offers a file to save. The study notes are original guides, not a copy of any textbook." })]
			})
		]
	});
}
function GradeSwitch({ grade, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-8 inline-flex overflow-hidden border border-line",
		role: "group",
		"aria-label": "Class",
		children: ["11", "12"].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-pressed": grade === value,
			onClick: () => onChange(value),
			className: grade === value ? "min-h-11 bg-ink px-4 text-paper" : "min-h-11 bg-sheet px-4 text-ink",
			children: ["Class ", value]
		}, value))
	});
}
//#endregion
export { Home as component };
