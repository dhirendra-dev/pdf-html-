import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Button, i as useReader } from "./router-CRcuYtYe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/last-chapter-DeIp8EjH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var units_and_measurements_default = "/assets/units-and-measurements-BgaOIro5.pdf";
function OpenPdf({ label, title, variant = "pen" }) {
	const inputRef = (0, import_react.useRef)(null);
	const openDoc = useReader((state) => state.openDoc);
	const [error, setError] = (0, import_react.useState)(null);
	async function onFile(file) {
		if (!file) return;
		const namedPdf = file.name.toLowerCase().endsWith(".pdf");
		if (file.type && file.type !== "application/pdf" && !namedPdf) {
			setError("Choose a PDF.");
			return;
		}
		const bytes = new Uint8Array(await file.arrayBuffer());
		openDoc({
			name: file.name,
			title: title ?? file.name.replace(/\.pdf$/i, ""),
			bytes
		});
		setError(null);
		if (inputRef.current) inputRef.current.value = "";
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant,
				className: "w-full sm:w-auto",
				onClick: () => inputRef.current?.click(),
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: inputRef,
				type: "file",
				accept: "application/pdf,.pdf",
				className: "sr-only",
				onChange: (event) => void onFile(event.target.files?.[0])
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-pen",
				children: error
			}) : null
		]
	});
}
function OpenSample({ label = "View a sample page" }) {
	const openDoc = useReader((state) => state.openDoc);
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function open() {
		setBusy(true);
		setError(null);
		try {
			const response = await fetch(units_and_measurements_default);
			if (!response.ok) throw new Error("missing");
			const bytes = new Uint8Array(await response.arrayBuffer());
			openDoc({
				name: "units-and-measurements.pdf",
				title: "Units and Measurements — sample",
				bytes
			});
		} catch {
			setError("The sample page could not be opened.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "line",
			className: "w-full sm:w-auto",
			disabled: busy,
			onClick: () => void open(),
			children: busy ? "Opening…" : label
		}), error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-pen",
			children: error
		}) : null]
	});
}
var KEY = "sutra-last-chapter";
function rememberChapter(chapter) {
	try {
		localStorage.setItem(KEY, JSON.stringify(chapter));
	} catch {}
}
function recallChapter() {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return null;
		const value = JSON.parse(raw);
		if (!value || typeof value.slug !== "string" || typeof value.title !== "string") return null;
		if (value.grade !== "11" && value.grade !== "12") return null;
		return value;
	} catch {
		return null;
	}
}
//#endregion
export { rememberChapter as i, OpenSample as n, recallChapter as r, OpenPdf as t };
