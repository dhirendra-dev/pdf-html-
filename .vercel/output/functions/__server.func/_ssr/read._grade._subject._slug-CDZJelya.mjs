import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as ChevronLeft } from "../_libs/lucide-react.mjs";
import { d as isGrade, f as isSubject, l as getChapter, n as Route, u as getSubject } from "./router-CRcuYtYe.mjs";
import { i as rememberChapter, n as OpenSample, t as OpenPdf } from "./last-chapter-DeIp8EjH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/read._grade._subject._slug-CDZJelya.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var label = "fill-ink font-serif text-sm";
function Diagram({ id }) {
	switch (id) {
		case "scale": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, {});
		case "atom": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom$1, {});
		case "line": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {});
		case "cell": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {});
		case "field": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {});
		case "voltaic": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Voltaic, {});
		case "transform": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Transform, {});
		case "helix": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Helix, {});
	}
}
function Scale() {
	const x0 = 36;
	const mm = 11;
	const ticks = [];
	for (let i = 0; i <= 50; i += 1) {
		const x = x0 + i * mm;
		const major = i % 10 === 0;
		const mid = i % 5 === 0;
		const h = major ? 26 : mid ? 16 : 9;
		ticks.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: x,
			x2: x,
			y1: 118,
			y2: 118 + h,
			className: "stroke-ink",
			strokeWidth: major ? 1.6 : 1
		}, i));
	}
	const mark = 311;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 230",
		role: "img",
		className: "h-auto w-full",
		"aria-label": "A scale reading 2.50 centimetres. The smallest division is one millimetre.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: x0,
				x2: 586,
				y1: 118,
				y2: 118,
				className: "stroke-ink",
				strokeWidth: "1.6"
			}),
			ticks,
			Array.from({ length: 6 }, (_, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: x0 + n * 10 * mm,
				y: 168,
				textAnchor: "middle",
				className: label,
				children: n
			}, n)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: 320,
				y: 196,
				textAnchor: "middle",
				className: "fill-muted font-serif text-xs",
				children: "centimetres"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: mark,
				x2: mark,
				y1: 78,
				y2: 150,
				className: "stroke-pen",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: mark,
				y: 64,
				textAnchor: "middle",
				className: "fill-pen font-serif text-sm",
				children: "2.50 cm"
			})
		]
	});
}
function Atom$1() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 340",
		role: "img",
		className: "h-auto w-full",
		"aria-label": "Bohr model of hydrogen-like orbits. The nucleus is at the centre. Electrons sit on shells n equals 1, 2 and 3.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "300",
				cy: "170",
				rx: "58",
				ry: "22",
				className: "fill-none stroke-ink",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "300",
				cy: "170",
				rx: "112",
				ry: "44",
				className: "fill-none stroke-ink",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "300",
				cy: "170",
				rx: "168",
				ry: "70",
				className: "fill-none stroke-ink",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "170",
				r: "16",
				className: "fill-pen"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "358",
				cy: "170",
				r: "6",
				className: "fill-ink"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "412",
				cy: "170",
				r: "6",
				className: "fill-ink"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "468",
				cy: "170",
				r: "6",
				className: "fill-ink"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "300",
				y: "176",
				textAnchor: "middle",
				className: "fill-paper font-serif text-xs",
				children: "+"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "300",
				y: "78",
				textAnchor: "middle",
				className: label,
				children: "n = 3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "300",
				y: "112",
				textAnchor: "middle",
				className: label,
				children: "n = 2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "300",
				y: "142",
				textAnchor: "middle",
				className: label,
				children: "n = 1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "520",
				y: "176",
				className: label,
				children: "electron"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "300",
				y: "280",
				textAnchor: "middle",
				className: "fill-muted font-serif text-sm",
				children: "Energy becomes less negative as n grows"
			})
		]
	});
}
function Line() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 320",
		role: "img",
		className: "h-auto w-full",
		"aria-label": "A straight line crossing the y-axis at 2 and the x-axis at 3. A slope triangle shows rise minus 2 for a run of 3.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "70",
				y1: "40",
				x2: "70",
				y2: "270",
				className: "stroke-ink",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "70",
				y1: "210",
				x2: "560",
				y2: "210",
				className: "stroke-ink",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "70",
				y1: "90",
				x2: "430",
				y2: "270",
				className: "stroke-pen",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
				points: "70,90 250,90 250,210",
				className: "fill-none stroke-ink",
				strokeWidth: "1.2",
				strokeDasharray: "4 4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "78",
				y: "36",
				className: label,
				children: "y"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "568",
				y: "216",
				className: label,
				children: "x"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "48",
				y: "94",
				textAnchor: "end",
				className: label,
				children: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "430",
				y: "232",
				textAnchor: "middle",
				className: label,
				children: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "150",
				y: "82",
				className: "fill-pen font-serif text-sm",
				children: "slope = −2/3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "250",
				y: "300",
				textAnchor: "middle",
				className: "fill-muted font-serif text-sm",
				children: "intercept form: x/3 + y/2 = 1"
			})
		]
	});
}
function Cell() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 400",
		role: "img",
		className: "h-auto w-full",
		"aria-label": "An animal cell. Labels mark the nucleus, mitochondrion, endoplasmic reticulum and Golgi stack inside the plasma membrane.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "24",
				y: "28",
				width: "592",
				height: "300",
				rx: "120",
				className: "fill-sheet stroke-ink",
				strokeWidth: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "250",
				cy: "170",
				rx: "78",
				ry: "62",
				className: "fill-pen-soft stroke-pen",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "268",
				cy: "160",
				r: "16",
				className: "fill-pen"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "250",
				y: "250",
				textAnchor: "middle",
				className: label,
				children: "nucleus"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "470",
				cy: "120",
				rx: "46",
				ry: "22",
				transform: "rotate(-28 470 120)",
				className: "fill-none stroke-ink",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "470",
				cy: "120",
				rx: "28",
				ry: "10",
				transform: "rotate(-28 470 120)",
				className: "fill-none stroke-ink",
				strokeWidth: "1.2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "500",
				y: "86",
				className: label,
				children: "mitochondrion"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M150 120 C170 100 190 140 210 112 S250 96 270 120",
				className: "fill-none stroke-ink",
				strokeWidth: "1.3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M146 132 C168 112 188 152 210 124 S252 108 274 132",
				className: "fill-none stroke-ink",
				strokeWidth: "1.3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "120",
				y: "92",
				className: label,
				children: "ER"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "400",
				y: "200",
				width: "36",
				height: "8",
				className: "fill-none stroke-ink"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "408",
				y: "212",
				width: "36",
				height: "8",
				className: "fill-none stroke-ink"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "416",
				y: "224",
				width: "36",
				height: "8",
				className: "fill-none stroke-ink"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "468",
				y: "230",
				className: label,
				children: "Golgi"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "320",
				y: "360",
				textAnchor: "middle",
				className: "fill-muted font-serif text-sm",
				children: "plasma membrane — the outer boundary"
			})
		]
	});
}
function Field() {
	const cx = 300;
	const cy = 168;
	const lines = [];
	for (let i = 0; i < 8; i += 1) {
		const a = Math.PI / 4 * i;
		const x2 = cx + Math.cos(a) * 150;
		const y2 = cy + Math.sin(a) * 110;
		const xm = cx + Math.cos(a) * 96;
		const ym = cy + Math.sin(a) * 70;
		lines.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: cx,
			y1: cy,
			x2,
			y2,
			className: "stroke-ink",
			strokeWidth: "1.3"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
			points: arrow(xm, ym, a),
			className: "fill-ink"
		})] }, i));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 330",
		role: "img",
		className: "h-auto w-full",
		"aria-label": "Electric field lines leaving a positive point charge and spreading outward. The lines do not cross.",
		children: [
			lines,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx,
				cy,
				r: "22",
				className: "fill-pen"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: cx,
				y: 173,
				textAnchor: "middle",
				className: "fill-paper font-serif text-base",
				children: "+"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "320",
				y: "308",
				textAnchor: "middle",
				className: "fill-muted font-serif text-sm",
				children: "field of an isolated positive charge"
			})
		]
	});
}
function arrow(x, y, angle) {
	const size = 7;
	const a1 = angle + Math.PI - .45;
	const a2 = angle + Math.PI + .45;
	return `${x},${y} ${x + Math.cos(a1) * size},${y + Math.sin(a1) * size} ${x + Math.cos(a2) * size},${y + Math.sin(a2) * size}`;
}
function Voltaic() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 320",
		role: "img",
		className: "h-auto w-full",
		"aria-label": "A zinc-copper cell. Electrons travel in the wire from the zinc anode to the copper cathode. A salt bridge joins the two beakers.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M80 150 H250",
				className: "stroke-ink",
				strokeWidth: "1.6",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M390 150 H560",
				className: "stroke-ink",
				strokeWidth: "1.6",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M250 150 V70 H390 V150",
				className: "stroke-ink",
				strokeWidth: "1.6",
				fill: "none"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "320",
				cy: "70",
				r: "22",
				className: "fill-sheet stroke-ink",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "320",
				y: "76",
				textAnchor: "middle",
				className: label,
				children: "V"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M150 250 Q320 120 490 250",
				className: "fill-none stroke-pen",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "70",
				y: "168",
				width: "150",
				height: "110",
				rx: "8",
				className: "fill-sheet stroke-ink",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "420",
				y: "168",
				width: "150",
				height: "110",
				rx: "8",
				className: "fill-sheet stroke-ink",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "120",
				y1: "150",
				x2: "120",
				y2: "250",
				className: "stroke-ink",
				strokeWidth: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "520",
				y1: "150",
				x2: "520",
				y2: "250",
				className: "stroke-pen",
				strokeWidth: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "145",
				y: "210",
				className: label,
				children: "Zn"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "460",
				y: "210",
				className: label,
				children: "Cu"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "145",
				y: "300",
				className: "fill-muted font-serif text-xs",
				children: "anode, oxidation"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "430",
				y: "300",
				className: "fill-muted font-serif text-xs",
				children: "cathode, reduction"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "250",
				y: "128",
				className: "fill-pen font-serif text-sm",
				children: "e−"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "230,146 242,150 230,154",
				className: "fill-pen"
			})
		]
	});
}
function Transform() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 320",
		role: "img",
		className: "h-auto w-full",
		"aria-label": "A unit square mapped by a matrix to a parallelogram. The area scale is the determinant.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "80",
				y1: "40",
				x2: "80",
				y2: "270",
				className: "stroke-ink",
				strokeWidth: "1.3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "80",
				y1: "230",
				x2: "580",
				y2: "230",
				className: "stroke-ink",
				strokeWidth: "1.3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M80 230 H200 V110 H80 Z",
				className: "fill-none stroke-muted",
				strokeWidth: "1.4",
				strokeDasharray: "5 4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M80 230 L200 230 L320 90 L160 110 Z",
				className: "fill-pen-soft stroke-pen",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "130",
				y: "252",
				textAnchor: "middle",
				className: "fill-muted font-serif text-xs",
				children: "unit square"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "360",
				y: "80",
				className: "fill-pen font-serif text-sm",
				children: "image"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "300",
				y: "300",
				textAnchor: "middle",
				className: "fill-muted font-serif text-sm",
				children: "columns of the matrix are the images of the basis vectors"
			})
		]
	});
}
function Helix() {
	const left = [];
	const right = [];
	const rungs = [];
	for (let i = 0; i <= 48; i += 1) {
		const x = 70 + i * 10;
		const y1 = 120 + Math.sin(i * .45) * 36;
		const y2 = 200 + Math.sin(i * .45 + Math.PI) * 36;
		left.push(`${i === 0 ? "M" : "L"} ${x} ${y1}`);
		right.push(`${i === 0 ? "M" : "L"} ${x} ${y2}`);
		if (i % 6 === 0) rungs.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: x,
			y1,
			x2: x,
			y2,
			className: "stroke-ink",
			strokeWidth: "1.2"
		}, i));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 640 300",
		role: "img",
		className: "h-auto w-full",
		"aria-label": "A schematic DNA double helix. The two strands run in opposite directions. Base pairs join them.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: left.join(" "),
				className: "fill-none stroke-pen",
				strokeWidth: "2.2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: right.join(" "),
				className: "fill-none stroke-ink",
				strokeWidth: "2.2"
			}),
			rungs,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "48",
				y: "90",
				className: "fill-pen font-serif text-sm",
				children: "5′"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "560",
				y: "250",
				className: "fill-pen font-serif text-sm",
				children: "3′"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "48",
				y: "250",
				className: label,
				children: "3′"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "560",
				y: "90",
				className: label,
				children: "5′"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "320",
				y: "284",
				textAnchor: "middle",
				className: "fill-muted font-serif text-sm",
				children: "A pairs with T · G pairs with C"
			})
		]
	});
}
function ChapterBody({ blocks }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-col gap-5",
		children: blocks.map((block, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockView, { block }, index))
	});
}
function BlockView({ block }) {
	switch (block.type) {
		case "h": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl text-ink",
			children: block.text
		});
		case "p": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-lg text-ink",
			children: block.text
		});
		case "ul": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex list-disc flex-col gap-2 pl-5 text-lg text-ink",
			children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
		});
		case "formula": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: "border-y border-line py-4 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
				className: "text-sm tracking-widest text-muted uppercase",
				children: block.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-2xl text-ink",
				children: block.expr
			})]
		});
		case "note": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "border-l-2 border-pen pl-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm tracking-widest text-pen uppercase",
				children: "Remember"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-lg text-ink",
				children: block.text
			})]
		});
		case "example": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "border border-line bg-sheet p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm tracking-widest text-pen uppercase",
					children: block.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-lg text-ink",
					children: block.prompt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-3 flex list-decimal flex-col gap-2 pl-5 text-ink",
					children: block.steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: step }, step))
				})
			]
		});
		case "diagram": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Figure, {
			id: block.id,
			caption: block.caption
		});
	}
}
function Figure({ id, caption }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "border border-line bg-sheet p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Diagram, { id }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
			className: "mt-2 text-sm text-muted",
			children: caption
		})]
	});
}
var lessons = {
	"11/physics/units-and-measurements": [
		{
			type: "p",
			text: "Every later chapter borrows the habits of this one. A reading is not a naked number. It is a number, a unit, and an honesty about how rough the instrument was."
		},
		{
			type: "h",
			text: "What a reading contains"
		},
		{
			type: "ul",
			items: [
				"The numerical value tells how many of the unit you counted.",
				"The unit tells what you counted. 2.50 cm is not 2.50.",
				"The least count is the smallest division the instrument can show. You cannot honestly claim a finer reading."
			]
		},
		{
			type: "diagram",
			id: "scale",
			caption: "Figure. A scale whose smallest mark is 1 mm. The indicated reading is 2.50 cm, so the absolute error is taken as 0.01 cm."
		},
		{
			type: "h",
			text: "Errors that travel into the answer"
		},
		{
			type: "p",
			text: "Absolute error has the same unit as the quantity. Relative error is absolute error divided by the measured value, and it has no unit. Percentage error is the relative error written as a percent."
		},
		{
			type: "formula",
			name: "Product or quotient",
			expr: "ΔZ / Z = ΔA / A + ΔB / B"
		},
		{
			type: "note",
			text: "When a quantity is raised to a power, multiply the relative error by that power. A squared length is twice as relatively uncertain as the length itself."
		},
		{
			type: "example",
			title: "Worked reading",
			prompt: "A rod is measured as 2.50 cm on a scale of least count 0.01 cm. Find the percentage error.",
			steps: [
				"Absolute error ΔL = 0.01 cm.",
				"Relative error = 0.01 / 2.50 = 0.004.",
				"Percentage error = 0.004 × 100 = 0.40%."
			]
		},
		{
			type: "p",
			text: "Dimensional analysis will catch an equation whose two sides are different kinds of quantity. It will not catch a missing factor of 2, because a pure number has no dimension."
		}
	],
	"11/chemistry/structure-of-atom": [
		{
			type: "p",
			text: "The atom is mostly empty, with almost all of its mass in a nucleus far smaller than the atom itself. The electrons are what chemistry actually uses."
		},
		{
			type: "diagram",
			id: "atom",
			caption: "Figure. Bohr orbits for a one-electron atom. The nucleus holds the positive charge. Each shell is labelled by the principal quantum number n."
		},
		{
			type: "h",
			text: "What Bohr got right, and where he stops"
		},
		{
			type: "ul",
			items: [
				"Angular momentum on an allowed orbit is a whole multiple of h / 2π.",
				"The electron loses or gains energy only when it changes orbit, as a photon.",
				"The energies for hydrogen are Eₙ = −13.6 / n² electronvolts.",
				"A second electron spoils the simple picture. Real atoms need orbitals, not fixed rings."
			]
		},
		{
			type: "formula",
			name: "Hydrogen levels",
			expr: "Eₙ = −13.6 / n² eV"
		},
		{
			type: "example",
			title: "A jump you can compute",
			prompt: "Find the energy of the electron in the second orbit of hydrogen.",
			steps: [
				"n = 2, so n² = 4.",
				"E₂ = −13.6 / 4 = −3.4 eV.",
				"It is higher (less negative) than E₁ = −13.6 eV, so the electron is less tightly held."
			]
		},
		{
			type: "note",
			text: "The four quantum numbers are n, l, mₗ and mₛ. Pauli’s rule: no two electrons in one atom have the same set of all four."
		}
	],
	"11/maths/straight-lines": [
		{
			type: "p",
			text: "A straight line is fixed once you know its tilt and where it stands. Slope is the tilt. An intercept says where it cuts an axis."
		},
		{
			type: "diagram",
			id: "line",
			caption: "Figure. The line through (0, 2) and (3, 0). Slope is rise over run = −2 / 3."
		},
		{
			type: "h",
			text: "Forms worth keeping"
		},
		{
			type: "ul",
			items: [
				"Slope from two points: m = (y₂ − y₁) / (x₂ − x₁).",
				"Point–slope: y − y₁ = m (x − x₁).",
				"Intercept: x/a + y/b = 1.",
				"General: ax + by + c = 0. Parallel lines share a and b. Perpendicular lines have slopes multiplying to −1."
			]
		},
		{
			type: "formula",
			name: "Distance from a point to a line",
			expr: "d = |a x₀ + b y₀ + c| / √(a² + b²)"
		},
		{
			type: "example",
			title: "Write the equation",
			prompt: "The line cuts the y-axis at 2 and the x-axis at 3. Find its equation.",
			steps: [
				"Slope m = (0 − 2) / (3 − 0) = −2/3.",
				"Using the y-intercept: y = (−2/3) x + 2.",
				"Clear the fraction: 2x + 3y − 6 = 0."
			]
		}
	],
	"11/biology/cell-the-unit-of-life": [
		{
			type: "p",
			text: "The cell is the smallest unit that is fully alive. Anything smaller — a virus, a mitochondrion on its own — depends on a cell to finish the job."
		},
		{
			type: "diagram",
			id: "cell",
			caption: "Figure. An animal cell, simplified. The plasma membrane is the boundary. The nucleus keeps the DNA. Mitochondria release energy. The Golgi stack packages material for dispatch."
		},
		{
			type: "h",
			text: "Three comparisons that exams return to"
		},
		{
			type: "ul",
			items: [
				"Prokaryotic cells have no true nucleus and no membrane-bound organelles. Eukaryotic cells have both.",
				"Plant cells add a cell wall, a large vacuole, and chloroplasts. Animal cells do not.",
				"Ribosomes make protein in both kinds of cell. They are not membrane-bound."
			]
		},
		{
			type: "note",
			text: "When you label a diagram, the line should touch the structure, not hover near it. A label that misses the membrane is marked as a miss."
		},
		{
			type: "p",
			text: "The nucleus is a double membrane with pores. Mitochondria have their own small DNA and make ATP. The endoplasmic reticulum is a fold of membrane: rough when ribosomes sit on it, smooth when they do not. The Golgi apparatus receives, modifies, and ships."
		}
	],
	"12/physics/electric-charges-and-fields": [
		{
			type: "p",
			text: "Charge is the property that electric force answers to. It is conserved in every ordinary process, and it comes in whole multiples of the elementary charge."
		},
		{
			type: "diagram",
			id: "field",
			caption: "Figure. Field lines of a positive point charge. They leave the charge and do not cross. Where lines are closer, the field is stronger."
		},
		{
			type: "formula",
			name: "Coulomb’s law",
			expr: "F = (1 / 4πε₀) |q₁ q₂| / r²"
		},
		{
			type: "ul",
			items: [
				"Like charges repel. Unlike charges attract. The force is along the line joining them.",
				"The electric field is the force on a unit positive test charge. Its unit is newton per coulomb.",
				"Field lines begin on positive charge and end on negative charge. They never cross.",
				"q = n e, with e = 1.6 × 10⁻¹⁹ C. You cannot have half an electron of charge in ordinary matter."
			]
		},
		{
			type: "example",
			title: "Two microcoulombs",
			prompt: "Find the force between 1 μC and 1 μC placed 10 cm apart in vacuum. Take 1/(4πε₀) = 9 × 10⁹.",
			steps: [
				"r = 0.10 m, so r² = 0.01.",
				"q₁ q₂ = 10⁻¹².",
				"F = 9 × 10⁹ × 10⁻¹² / 0.01 = 0.90 N. The charges are like, so the force is repulsive."
			]
		}
	],
	"12/chemistry/electrochemistry": [
		{
			type: "p",
			text: "A cell is a redox reaction pulled apart in space, so the electrons have to travel through a wire. That detour is the current."
		},
		{
			type: "diagram",
			id: "voltaic",
			caption: "Figure. A zinc–copper cell. Zinc is oxidised at the anode. Copper ions are reduced at the cathode. Electrons in the wire run from zinc toward copper. The salt bridge keeps the beakers electrically neutral."
		},
		{
			type: "formula",
			name: "From standard reduction potentials",
			expr: "E°cell = E°cathode − E°anode"
		},
		{
			type: "example",
			title: "The Daniell value",
			prompt: "E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V. Find E°cell when zinc is the anode.",
			steps: [
				"Cathode is copper, anode is zinc.",
				"E°cell = 0.34 − (−0.76) = 1.10 V.",
				"The positive value means the reaction, as written with zinc oxidised, is spontaneous under standard conditions."
			]
		},
		{
			type: "note",
			text: "The Nernst equation lowers or raises this voltage when concentrations are not 1 M. A concentrated reactant side pushes the cell voltage up."
		}
	],
	"12/maths/matrices": [
		{
			type: "p",
			text: "A matrix is a way of writing a linear rule. Its columns say where the basis vectors go. Multiplication is composition of those rules, which is why order matters."
		},
		{
			type: "diagram",
			id: "transform",
			caption: "Figure. A matrix sends the unit square to a parallelogram. The determinant is the factor by which area changes, including a sign for a flip."
		},
		{
			type: "ul",
			items: [
				"Order is rows by columns. A 2 × 3 matrix is not a 3 × 2 matrix.",
				"Add only when the orders match, entry by entry.",
				"The product AB exists when the columns of A equal the rows of B.",
				"AB and BA are different rules. Do not cancel a matrix from both sides unless you multiply by an inverse, on the same side."
			]
		},
		{
			type: "formula",
			name: "When the product exists",
			expr: "(m × n) (n × p) = m × p"
		},
		{
			type: "example",
			title: "One column, moved",
			prompt: "A = [[1, 2], [0, 1]]. Find A times the column (0, 1).",
			steps: [
				"The product is a 2 × 1 column.",
				"First entry: 1×0 + 2×1 = 2.",
				"Second entry: 0×0 + 1×1 = 1. So (0, 1) goes to (2, 1)."
			]
		}
	],
	"12/biology/molecular-basis-of-inheritance": [
		{
			type: "p",
			text: "Inheritance at the molecular scale is a sequence of bases, copied, then read. The shape of the molecule is what makes the copying possible."
		},
		{
			type: "diagram",
			id: "helix",
			caption: "Figure. DNA as two antiparallel strands. One runs 5′ to 3′ while its partner runs 3′ to 5′. Adenine pairs with thymine. Guanine pairs with cytosine."
		},
		{
			type: "h",
			text: "The three processes"
		},
		{
			type: "ul",
			items: [
				"Replication copies DNA before a cell divides. Each daughter double helix keeps one parental strand. That is the semi-conservative result.",
				"Transcription makes an RNA copy of a gene. In eukaryotes the primary transcript is edited before it leaves the nucleus.",
				"Translation reads the RNA three bases at a time. Each codon names an amino acid, or a stop."
			]
		},
		{
			type: "note",
			text: "A with T is held by two hydrogen bonds. G with C is held by three. A DNA richer in G and C takes more heat to separate."
		},
		{
			type: "p",
			text: "The genetic code is degenerate: several codons can name the same amino acid. It is read continuously, without commas, from a fixed start. The same codon means the same amino acid in almost every organism."
		}
	]
};
function lessonFor(grade, subject, slug) {
	return lessons[`${grade}/${subject}/${slug}`];
}
function ReadPage() {
	const { grade, subject, slug } = Route.useParams();
	const chapter = getChapter(grade, subject, slug);
	const subjectMeta = getSubject(subject);
	const blocks = lessonFor(grade, subject, slug);
	(0, import_react.useEffect)(() => {
		if (!chapter || !isGrade(grade) || !isSubject(subject)) return;
		rememberChapter({
			grade,
			subject,
			slug: chapter.slug,
			title: chapter.title
		});
	}, [
		chapter,
		grade,
		subject
	]);
	if (!chapter || !subjectMeta || !isGrade(grade) || !isSubject(subject)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-5 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl",
			children: "This chapter is not on the shelf."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			className: "mt-4 inline-block text-pen",
			children: "Back to the library"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen w-full max-w-2xl px-5 py-6 pb-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/c/$grade/$subject",
				params: {
					grade,
					subject
				},
				className: "inline-flex min-h-11 items-center gap-1 text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
					"aria-hidden": "true",
					className: "size-5"
				}), subjectMeta.label]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm tracking-widest text-pen uppercase",
				children: [
					"Class ",
					grade,
					" · ",
					chapter.part
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-4xl text-balance text-ink",
				children: chapter.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: blocks ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterBody, { blocks }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg text-ink",
							children: chapter.points[0]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "flex list-disc flex-col gap-2 pl-5 text-lg text-ink",
							children: chapter.points.slice(1).map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: point }, point))
						}),
						chapter.formula ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "border-y border-line py-4 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
								className: "text-sm tracking-widest text-muted uppercase",
								children: chapter.formula.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl",
								children: chapter.formula.expr
							})]
						}) : null
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10 border border-line bg-sheet p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "Open the chapter PDF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-ink",
						children: "The file is converted in this browser into HTML pages. Every printed page is shown, including diagrams. Nothing is uploaded, and there is no download."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-col gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenPdf, {
							label: "Choose a PDF",
							title: chapter.title
						}), chapter.sample ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenSample, { label: "Try the sample chapter" }) : null]
					})
				]
			})
		]
	});
}
//#endregion
export { ReadPage as component };
