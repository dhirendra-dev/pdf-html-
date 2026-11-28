import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as createFileRoute, b as useRouter, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Plus, i as Search, n as TriangleAlert, o as Minus, t as X } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog-GXpT6kTF.js
var SUBJECTS = [
	{
		id: "physics",
		label: "Physics",
		line: "From the metre scale to the nucleus"
	},
	{
		id: "chemistry",
		label: "Chemistry",
		line: "Atoms, equilibrium, and carbon compounds"
	},
	{
		id: "maths",
		label: "Mathematics",
		line: "Algebra, geometry, and calculus"
	},
	{
		id: "biology",
		label: "Biology",
		line: "The cell, the body, and living systems"
	}
];
var BOOKS = {
	"11": {
		physics: [
			ch("units-and-measurements", "Units and Measurements", "Part I", [
				"A measurement is a number with a unit, no sharper than the instrument.",
				"Check an equation by dimensions before you trust the algebra.",
				"Relative errors add for products and quotients."
			], {
				name: "Relative error in a product",
				expr: "ΔZ / Z = ΔA / A + ΔB / B"
			}, true),
			ch("motion-in-a-straight-line", "Motion in a Straight Line", "Part I", [
				"Distance is the path length. Displacement is the change in position.",
				"The three constant-acceleration equations assume a does not change.",
				"Slope of an x–t graph is velocity. Area under a v–t graph is displacement."
			], {
				name: "Constant acceleration",
				expr: "v² = u² + 2 a s"
			}),
			ch("motion-in-a-plane", "Motion in a Plane", "Part I", [
				"Break a vector into perpendicular components, then add those.",
				"Time of flight and range follow from horizontal and vertical motion being independent.",
				"Uniform circular motion still accelerates, towards the centre."
			], {
				name: "Centripetal acceleration",
				expr: "a = v² / r"
			}),
			ch("laws-of-motion", "Laws of Motion", "Part I", [
				"Draw one free-body diagram per object before writing F = ma.",
				"A third-law pair acts on two different bodies, never on the same one.",
				"Static friction adjusts up to μs N. Kinetic friction is μk N."
			], {
				name: "Newton’s second law",
				expr: "F = m a"
			}),
			ch("work-energy-and-power", "Work, Energy and Power", "Part I", [
				"Work is force along the displacement, not the force alone.",
				"A conservative force stores the change as potential energy.",
				"Power is the rate of doing work, also F · v for a constant force."
			], {
				name: "Work–energy theorem",
				expr: "Wnet = ΔK"
			}),
			ch("system-of-particles", "System of Particles and Rotational Motion", "Part I", [
				"The centre of mass moves as if all external force acted there.",
				"Torque is r × F. Its direction sets the sense of rotation.",
				"Rolling without slipping links v and ω by v = ω r."
			], {
				name: "Moment of inertia sum",
				expr: "I = Σ m r²"
			}),
			ch("gravitation", "Gravitation", "Part I", [
				"Newton’s law of gravitation is always attractive for ordinary masses.",
				"g falls with height and is smaller deeper inside a uniform Earth.",
				"Orbital speed depends on radius, not on the satellite’s mass."
			], {
				name: "Gravitational force",
				expr: "F = G M m / r²"
			}),
			ch("mechanical-properties-of-solids", "Mechanical Properties of Solids", "Part II", [
				"Stress is force per area. Strain is a fractional change in size.",
				"Within the elastic limit, stress is proportional to strain.",
				"The breaking point is not the same as the elastic limit."
			], {
				name: "Young’s modulus",
				expr: "Y = (F / A) / (ΔL / L)"
			}),
			ch("mechanical-properties-of-fluids", "Mechanical Properties of Fluids", "Part II", [
				"Pressure in a liquid at rest grows with depth: P = P0 + ρ g h.",
				"Bernoulli compares pressure, speed, and height along a streamline.",
				"Viscosity opposes relative motion between layers of fluid."
			], {
				name: "Bernoulli",
				expr: "P + ρ g h + ½ ρ v² = constant"
			}),
			ch("thermal-properties-of-matter", "Thermal Properties of Matter", "Part II", [
				"Temperature marks how hot a body is. Heat is energy in transit.",
				"Most solids expand in length, area, and volume as temperature rises.",
				"A black body is a perfect absorber and a perfect emitter."
			], {
				name: "Linear expansion",
				expr: "ΔL = α L ΔT"
			}),
			ch("thermodynamics", "Thermodynamics", "Part II", [
				"The first law is energy conservation: ΔQ = ΔU + ΔW.",
				"An isothermal process keeps temperature fixed. An adiabatic one transfers no heat.",
				"No engine can be more efficient than a Carnot engine between the same two temperatures."
			], {
				name: "First law",
				expr: "ΔQ = ΔU + ΔW"
			}),
			ch("kinetic-theory", "Kinetic Theory", "Part II", [
				"An ideal gas is point particles that collide elastically and ignore each other between collisions.",
				"Pressure comes from momentum delivered to the walls.",
				"Average kinetic energy per molecule depends only on temperature."
			], {
				name: "Ideal gas",
				expr: "P V = n R T"
			}),
			ch("oscillations", "Oscillations", "Part II", [
				"Simple harmonic motion has acceleration proportional to minus displacement.",
				"A spring and a simple pendulum are SHM only for small amplitude, the pendulum strictly for small angle.",
				"Energy swaps between kinetic and potential, twice per cycle."
			], {
				name: "Spring period",
				expr: "T = 2π √(m / k)"
			}),
			ch("waves", "Waves", "Part II", [
				"A wave transports energy and a pattern, not the medium itself.",
				"v = f λ holds for the wave speed, frequency, and wavelength.",
				"A standing wave is interference of two waves of equal frequency travelling opposite ways."
			], {
				name: "Wave speed",
				expr: "v = f λ"
			})
		],
		chemistry: [
			ch("some-basic-concepts", "Some Basic Concepts of Chemistry", "Physical chemistry", [
				"The mole is 6.022 × 10²³ specified particles, not a spoon of substance.",
				"Molarity changes with temperature because the solution’s volume changes.",
				"A balanced equation gives mole ratios, which you then turn into mass."
			], {
				name: "Molarity",
				expr: "M = moles of solute / litres of solution"
			}),
			ch("structure-of-atom", "Structure of Atom", "Physical chemistry", [
				"Almost all the mass sits in a tiny positive nucleus.",
				"Bohr’s orbits fit hydrogen. They do not fit multi-electron atoms.",
				"Four quantum numbers label an electron. No two electrons in an atom share all four."
			], {
				name: "Hydrogen energy levels",
				expr: "Eₙ = −13.6 / n² eV"
			}),
			ch("classification-of-elements", "Classification of Elements and Periodicity", "Physical chemistry", [
				"Modern arrangement follows atomic number, not atomic mass.",
				"Across a period, atoms get smaller and hold their electrons more tightly.",
				"Down a group, size grows and ionisation enthalpy generally falls."
			], {
				name: "Effective nuclear charge",
				expr: "Zeff = Z − σ"
			}),
			ch("chemical-bonding", "Chemical Bonding and Molecular Structure", "Physical chemistry", [
				"A bond forms when the resulting arrangement is lower in energy.",
				"VSEPR predicts shape from electron pairs. Lone pairs take more room than bond pairs.",
				"Hybridisation is a model for geometry, not a thing you can weigh."
			], {
				name: "Bond order",
				expr: "Bond order = (Nb − Na) / 2"
			}),
			ch("thermodynamics", "Thermodynamics", "Physical chemistry", [
				"ΔH is the heat of reaction at constant pressure.",
				"A negative ΔG means the forward reaction is spontaneous as written.",
				"ΔG and the equilibrium constant are linked. A large K means a largely negative ΔG°."
			], {
				name: "Gibbs equation",
				expr: "ΔG = ΔH − T ΔS"
			}),
			ch("equilibrium", "Equilibrium", "Physical chemistry", [
				"Equilibrium is dynamic: forward and reverse rates match, concentrations do not have to.",
				"Kc uses concentrations. Kp uses partial pressures. They match only if Δn = 0.",
				"Le Chatelier predicts the shift. It does not change K at constant temperature."
			], {
				name: "pH of a strong acid",
				expr: "pH = −log₁₀ [H⁺]"
			}),
			ch("redox-reactions", "Redox Reactions", "Physical chemistry", [
				"Oxidation is loss of electrons. Reduction is gain. They happen together.",
				"The oxidising agent is the species that gets reduced.",
				"Balance atoms, then charges, using H⁺, OH⁻, and H₂O to suit the medium."
			], {
				name: "Oxidation number change",
				expr: "Electrons lost = electrons gained"
			}),
			ch("organic-basics", "Organic Chemistry: Basic Principles", "Organic chemistry", [
				"A functional group, not the carbon count, decides most reactions.",
				"Inductive, resonance, and hyperconjugation effects explain where charge sits.",
				"IUPAC names number the chain so the principal functional group gets the lowest legal number."
			]),
			ch("hydrocarbons", "Hydrocarbons", "Organic chemistry", [
				"Alkanes substitute. Alkenes and alkynes add across the multiple bond.",
				"Markovnikov addition puts the richer hydrogen-end on the carbon that already has more hydrogens, unless peroxide is present for HBr.",
				"Benzene substitutes and keeps the ring. It does not add like an alkene."
			], {
				name: "General alkane",
				expr: "CₙH₂ₙ₊₂"
			})
		],
		maths: [
			ch("sets", "Sets", "Sets and functions", [
				"A set is a defined collection. Order and repeats do not make new elements.",
				"Union, intersection, and complement obey De Morgan’s laws.",
				"The number of subsets of a set with n elements is 2ⁿ."
			], {
				name: "De Morgan",
				expr: "(A ∪ B)′ = A′ ∩ B′"
			}),
			ch("relations-and-functions", "Relations and Functions", "Sets and functions", [
				"A relation is any subset of A × B. A function gives each input exactly one output.",
				"One-one and onto together make a bijection, which has an inverse.",
				"The domain is the set of allowed inputs, not every real number by default."
			]),
			ch("trigonometric-functions", "Trigonometric Functions", "Sets and functions", [
				"Sine and cosine repeat every 2π. Tangent repeats every π.",
				"sin²θ + cos²θ = 1 is the identity the others come from.",
				"Allied-angle rules reduce any angle to a value in the first quadrant."
			], {
				name: "Pythagorean identity",
				expr: "sin²θ + cos²θ = 1"
			}),
			ch("complex-numbers", "Complex Numbers and Quadratic Equations", "Algebra", [
				"i² = −1. A complex number is a + ib, plotted as the point (a, b).",
				"The modulus is the distance from the origin. The argument is the angle.",
				"A quadratic with negative discriminant has two conjugate complex roots."
			], {
				name: "Modulus",
				expr: "|z| = √(a² + b²)"
			}),
			ch("linear-inequalities", "Linear Inequalities", "Algebra", [
				"Multiplying an inequality by a negative number reverses the sign.",
				"A pair of linear inequalities describes a region, not a single point.",
				"On a number line, a strict inequality is an open circle."
			]),
			ch("permutations-and-combinations", "Permutations and Combinations", "Algebra", [
				"A permutation cares about order. A combination does not.",
				"ⁿPᵣ = n! / (n − r)!. ⁿCᵣ = n! / (r! (n − r)!).",
				"If order is imposed after choosing, multiply the combination by the arrangements."
			], {
				name: "Combinations",
				expr: "ⁿCᵣ = n! / (r! (n − r)!)"
			}),
			ch("binomial-theorem", "Binomial Theorem", "Algebra", [
				"(a + b)ⁿ expands into n + 1 terms.",
				"The general term is Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ.",
				"For a positive integer n the expansion is finite."
			], {
				name: "Binomial expansion",
				expr: "(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ"
			}),
			ch("sequences-and-series", "Sequences and Series", "Algebra", [
				"An AP has a constant difference. A GP has a constant ratio.",
				"The sum of the first n natural numbers is n(n + 1) / 2.",
				"An infinite GP sums to a / (1 − r) only when |r| < 1."
			], {
				name: "Sum of a GP",
				expr: "Sₙ = a (rⁿ − 1) / (r − 1)"
			}),
			ch("straight-lines", "Straight Lines", "Coordinate geometry", [
				"Slope is rise over run, and also tan of the inclination.",
				"Two lines are parallel when slopes match, perpendicular when the product of slopes is −1.",
				"The intercept form is the fastest sketch: mark a on x and b on y."
			], {
				name: "Point to line",
				expr: "d = |ax₀ + by₀ + c| / √(a² + b²)"
			}),
			ch("conic-sections", "Conic Sections", "Coordinate geometry", [
				"A conic is the cut of a plane through a double cone.",
				"Circle, parabola, ellipse, and hyperbola differ by how the cut sits.",
				"The standard equations assume the centre or vertex is at the origin unless you shift it."
			], {
				name: "Circle",
				expr: "(x − h)² + (y − k)² = r²"
			}),
			ch("introduction-to-3d", "Introduction to Three Dimensional Geometry", "Coordinate geometry", [
				"A point in space needs three coordinates (x, y, z).",
				"Distance is the straight-line form of Pythagoras in three dimensions.",
				"The section formula still divides a segment in a given ratio."
			], {
				name: "Distance",
				expr: "d = √((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²)"
			}),
			ch("limits-and-derivatives", "Limits and Derivatives", "Calculus", [
				"A limit asks what the values approach, not what the function does at the point.",
				"The derivative is the limit of [f(x+h) − f(x)] / h as h tends to 0.",
				"Differentiability implies continuity. The converse is false."
			], {
				name: "Derivative of xⁿ",
				expr: "d/dx (xⁿ) = n xⁿ⁻¹"
			}),
			ch("statistics", "Statistics", "Statistics and probability", [
				"Mean, median, and mode answer different questions about the same data.",
				"Variance is the mean of squared deviations. Standard deviation is its square root.",
				"A larger spread, not a larger mean, means a larger standard deviation."
			], {
				name: "Variance",
				expr: "σ² = Σ (xᵢ − x̄)² / n"
			}),
			ch("probability", "Probability", "Statistics and probability", [
				"Probability is favourable outcomes over equally likely outcomes, in the simple model.",
				"P(A or B) = P(A) + P(B) − P(A and B).",
				"If A and B cannot happen together, the intersection term is zero."
			], {
				name: "Addition rule",
				expr: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"
			})
		],
		biology: [
			ch("the-living-world", "The Living World", "Diversity", [
				"Living things grow, metabolise, respond, and reproduce. No single line is enough on its own.",
				"Nomenclature gives each species a two-word Latin name.",
				"Taxonomic categories run from species up to kingdom."
			]),
			ch("biological-classification", "Biological Classification", "Diversity", [
				"Whittaker’s five kingdoms sort life by cell type, body plan, and nutrition.",
				"Monera are prokaryotic. Protista are unicellular eukaryotes.",
				"Viruses sit outside the five kingdoms. They have no cellular machinery of their own."
			]),
			ch("plant-kingdom", "Plant Kingdom", "Diversity", [
				"Algae, bryophytes, pteridophytes, gymnosperms, and angiosperms are the usual teaching sequence.",
				"A life cycle alternates a haploid gametophyte with a diploid sporophyte.",
				"In flowering plants the sporophyte is the plant you see."
			]),
			ch("animal-kingdom", "Animal Kingdom", "Diversity", [
				"Animals are multicellular, heterotrophic, and lack a cell wall.",
				"Symmetry, coelom, and notochord are the cuts that sort the phyla.",
				"Chordates have a notochord, a dorsal nerve cord, and pharyngeal slits at some stage."
			]),
			ch("morphology-of-flowering-plants", "Morphology of Flowering Plants", "Structural organisation", [
				"Root, stem, leaf, flower, and fruit are the organs to name and modify.",
				"A flower’s formula compresses symmetry, sex, and the numbers of floral parts.",
				"Venation, phyllotaxy, and placentation are the usual diagram labels."
			]),
			ch("anatomy-of-flowering-plants", "Anatomy of Flowering Plants", "Structural organisation", [
				"Meristems divide. Permanent tissues have taken up a job.",
				"Dicot and monocot stems differ in how the vascular bundles are arranged.",
				"Secondary growth in dicots adds wood from the vascular cambium."
			]),
			ch("structural-organisation-in-animals", "Structural Organisation in Animals", "Structural organisation", [
				"Tissue level comes before organ level. Epithelium, connective, muscle, and nerve are the four animal tissues.",
				"A cockroach is the type study: segmentation outside, organ systems inside.",
				"Morphology questions reward a clean labelled drawing more than a paragraph."
			]),
			ch("cell-the-unit-of-life", "Cell: The Unit of Life", "Cell", [
				"Every cell has a membrane, cytoplasm, and genetic material.",
				"Prokaryotes lack a true nucleus and membrane-bound organelles.",
				"Mitochondria and chloroplasts make ATP and sugar. The nucleus keeps the DNA."
			]),
			ch("biomolecules", "Biomolecules", "Cell", [
				"Proteins are amino-acid chains. Their shape does the chemistry.",
				"Enzymes lower activation energy. They are not used up.",
				"DNA stores the sequence. RNA carries it into protein making."
			], {
				name: "A protein is a polymer",
				expr: "amino acids → peptide bonds → polypeptide"
			}),
			ch("cell-cycle-and-division", "Cell Cycle and Cell Division", "Cell", [
				"Interphase is not rest. DNA replicates in S phase.",
				"Mitosis keeps the chromosome number. Meiosis halves it.",
				"Crossing over in prophase I is a source of new combinations."
			]),
			ch("photosynthesis", "Photosynthesis in Higher Plants", "Plant physiology", [
				"Light reactions sit in the thylakoid. The Calvin cycle sits in the stroma.",
				"Water is split. Oxygen released comes from water, not from CO₂.",
				"C3, C4, and CAM plants fix carbon differently, mostly to cope with oxygen and heat."
			], {
				name: "Overall photosynthesis",
				expr: "6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O"
			}),
			ch("respiration-in-plants", "Respiration in Plants", "Plant physiology", [
				"Glycolysis is in the cytoplasm and does not need oxygen.",
				"The Krebs cycle turns pyruvate’s carbon into CO₂ inside the mitochondrion.",
				"Fermentation regenerates NAD⁺ when oxygen is absent, and yields much less ATP."
			], {
				name: "Aerobic yield, teaching value",
				expr: "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energy"
			}),
			ch("plant-growth-and-development", "Plant Growth and Development", "Plant physiology", [
				"Growth is a permanent increase in size. Development is the sequence of changes to maturity.",
				"Auxin, gibberellin, cytokinin, ethylene, and abscisic acid are the five to know.",
				"Photoperiod and temperature can decide when a plant flowers."
			]),
			ch("breathing-and-exchange", "Breathing and Exchange of Gases", "Human physiology", [
				"Ventilation moves air. Exchange is diffusion across a thin moist surface.",
				"Haemoglobin carries most oxygen. A little travels dissolved.",
				"CO₂ travels as bicarbonate in plasma more than as a dissolved gas."
			]),
			ch("body-fluids-and-circulation", "Body Fluids and Circulation", "Human physiology", [
				"Blood is plasma plus cells. Lymph is the fluid that has left the capillaries.",
				"The human heart is double: lungs on the right circuit, body on the left.",
				"Arteries leave the heart. Veins return to it. Capillaries are where exchange happens."
			]),
			ch("excretory-products", "Excretory Products and Their Elimination", "Human physiology", [
				"Ammonia, urea, and uric acid are the three nitrogenous wastes to compare.",
				"The nephron filters at the glomerulus, then reclaims what the body still needs.",
				"ADH and the loop of Henle decide how concentrated the urine becomes."
			]),
			ch("locomotion-and-movement", "Locomotion and Movement", "Human physiology", [
				"A skeletal muscle fibre contracts when actin slides over myosin.",
				"ATP and calcium ions are both required. Neither is optional.",
				"Joints decide which way two bones are allowed to move."
			]),
			ch("neural-control", "Neural Control and Coordination", "Human physiology", [
				"A neuron carries an impulse. A synapse passes it, usually by a chemical.",
				"The brain’s regions have jobs: cerebrum for thought and sense, cerebellum for balance.",
				"A reflex arc answers before the message has been thought about."
			]),
			ch("chemical-coordination", "Chemical Coordination and Integration", "Human physiology", [
				"Hormones are chemical signals thrown into the blood.",
				"The pituitary links the nervous system to several other glands.",
				"Insulin lowers blood glucose. Glucagon raises it. They are a pair."
			])
		]
	},
	"12": {
		physics: [
			ch("electric-charges-and-fields", "Electric Charges and Fields", "Part I", [
				"Charge is conserved and comes in multiples of e.",
				"Coulomb’s law has the same shape as gravity, but charge can repel.",
				"Field lines start on positive charge, end on negative charge, and never cross."
			], {
				name: "Coulomb’s law",
				expr: "F = (1 / 4πε₀) |q₁ q₂| / r²"
			}),
			ch("electrostatic-potential", "Electrostatic Potential and Capacitance", "Part I", [
				"Potential is work per unit charge. The field is minus the slope of potential.",
				"A conductor in electrostatics has the same potential throughout its material.",
				"Capacitance of a parallel-plate capacitor grows with area and falls with separation."
			], {
				name: "Parallel plates",
				expr: "C = ε₀ A / d"
			}),
			ch("current-electricity", "Current Electricity", "Part I", [
				"Current is charge per time. In a metal the drifting charges are electrons.",
				"Ohm’s law is V = IR for ohmic conductors at fixed temperature.",
				"Kirchhoff’s junction rule saves charge. The loop rule saves energy."
			], {
				name: "Ohm’s law",
				expr: "V = I R"
			}),
			ch("moving-charges-and-magnetism", "Moving Charges and Magnetism", "Part I", [
				"A moving charge feels F = q v B sinθ, perpendicular to v and B.",
				"A current-carrying wire feels a force in a magnetic field.",
				"The field of a long straight wire circles the wire and falls as 1/r."
			], {
				name: "Lorentz force",
				expr: "F = q (E + v × B)"
			}),
			ch("magnetism-and-matter", "Magnetism and Matter", "Part I", [
				"A bar magnet’s field looks, from far away, like an electric dipole’s.",
				"Materials are dia, para, or ferro according to how they answer a field.",
				"Earth’s magnetism is described by declination, dip, and the horizontal component."
			]),
			ch("electromagnetic-induction", "Electromagnetic Induction", "Part I", [
				"An emf appears when the magnetic flux through a circuit changes.",
				"Lenz’s law sets the direction: the induced current opposes the change that caused it.",
				"Self-inductance is the coil’s inertia against a change in its own current."
			], {
				name: "Faraday",
				expr: "ε = − dΦ / dt"
			}),
			ch("alternating-current", "Alternating Current", "Part I", [
				"An alternating emf is written as ε = ε₀ sin ωt.",
				"A resistor, inductor, and capacitor do not reach their peak currents together.",
				"Average power depends on the power factor, cos φ."
			], {
				name: "rms from peak",
				expr: "Irms = I₀ / √2"
			}),
			ch("electromagnetic-waves", "Electromagnetic Waves", "Part I", [
				"A changing electric field produces a changing magnetic field, and the pair travels.",
				"The wave needs no medium. Its speed in vacuum is c.",
				"The spectrum is one family: radio through gamma rays, different only in wavelength."
			], {
				name: "Speed of light",
				expr: "c = 1 / √(μ₀ ε₀)"
			}),
			ch("ray-optics", "Ray Optics and Optical Instruments", "Part II", [
				"Reflection and refraction are the two things a ray does at a surface.",
				"The lens formula relates object distance, image distance, and focal length.",
				"A microscope and a telescope both magnify, for different jobs."
			], {
				name: "Thin lens",
				expr: "1/v − 1/u = 1/f"
			}),
			ch("wave-optics", "Wave Optics", "Part II", [
				"Young’s double slit is interference of two coherent sources.",
				"Fringe width is β = λ D / d.",
				"A single slit diffracts. Polarisation shows that light’s oscillation has a direction."
			], {
				name: "Fringe width",
				expr: "β = λ D / d"
			}),
			ch("dual-nature", "Dual Nature of Radiation and Matter", "Part II", [
				"Photoelectric emission is immediate. Intensity changes the number of electrons, not their maximum energy.",
				"Stopping potential measures the maximum kinetic energy.",
				"de Broglie gave a wavelength to matter: λ = h / p."
			], {
				name: "Photoelectric equation",
				expr: "Kmax = h f − φ"
			}),
			ch("atoms", "Atoms", "Part II", [
				"Rutherford’s nucleus explains large-angle scattering.",
				"Bohr quantised angular momentum and got hydrogen’s line spectrum.",
				"The model fails for atoms with more than one electron."
			], {
				name: "Bohr radius scale",
				expr: "rₙ = n² a₀"
			}),
			ch("nuclei", "Nuclei", "Part II", [
				"Mass number A is protons plus neutrons. Atomic number Z is protons.",
				"Binding energy per nucleon peaks near iron. That is why fusion and fission both can release energy.",
				"Radioactive decay is random for one nucleus and exponential for many."
			], {
				name: "Decay law",
				expr: "N = N₀ e^(−λ t)"
			}),
			ch("semiconductor-electronics", "Semiconductor Electronics", "Part II", [
				"A pure semiconductor conducts a little. Doping decides whether the carriers are electrons or holes.",
				"A p–n junction conducts easily one way and barely the other.",
				"A junction diode, a rectifier, and a transistor are the devices to draw cleanly."
			])
		],
		chemistry: [
			ch("solutions", "Solutions", "Physical chemistry", [
				"A solution is homogeneous. Concentration can be stated as mole fraction, molarity, or molality.",
				"Molality does not use volume, so it survives a change of temperature.",
				"Raoult’s law and colligative properties depend on the number of solute particles."
			], {
				name: "Raoult’s law",
				expr: "p = p° x"
			}),
			ch("electrochemistry", "Electrochemistry", "Physical chemistry", [
				"Oxidation is at the anode. Reduction is at the cathode. Electrons leave the anode.",
				"E°cell is the cathode reduction potential minus the anode reduction potential.",
				"The Nernst equation corrects E° for concentrations that are not standard."
			], {
				name: "Standard cell",
				expr: "E°cell = E°cathode − E°anode"
			}),
			ch("chemical-kinetics", "Chemical Kinetics", "Physical chemistry", [
				"Rate is change in concentration per time, always taken as positive.",
				"Order is experimental. Molecularity belongs to a single step.",
				"A first-order half-life does not depend on the starting concentration."
			], {
				name: "First-order half-life",
				expr: "t½ = 0.693 / k"
			}),
			ch("d-and-f-block", "The d- and f-Block Elements", "Inorganic chemistry", [
				"Transition metals have an incomplete d subshell in the atom or a common ion.",
				"Colour and variable oxidation state both come from the d electrons.",
				"Lanthanoid contraction is the steady shrink across the 4f series."
			]),
			ch("coordination-compounds", "Coordination Compounds", "Inorganic chemistry", [
				"A complex ion is a metal attached to ligands by coordinate bonds.",
				"Werner’s theory separates primary and secondary valences.",
				"Crystal-field splitting explains colour and whether a complex is high spin or low spin."
			], {
				name: "Coordination entity",
				expr: "[M Lₙ] charge"
			}),
			ch("haloalkanes-and-haloarenes", "Haloalkanes and Haloarenes", "Organic chemistry", [
				"The C–X bond is polar. That is why nucleophiles attack the carbon.",
				"Primary haloalkanes prefer SN2. Tertiary ones prefer SN1.",
				"Aryl halides do not do SN1 or SN2 the way alkyl halides do."
			]),
			ch("alcohols-phenols-ethers", "Alcohols, Phenols and Ethers", "Organic chemistry", [
				"Alcohols hydrogen-bond, so they boil higher than ethers of similar mass.",
				"Phenol is more acidic than ethanol because the phenoxide ion is resonance-stabilised.",
				"Ethers are comparatively unreactive, which is why they are used as solvents."
			]),
			ch("aldehydes-ketones-acids", "Aldehydes, Ketones and Carboxylic Acids", "Organic chemistry", [
				"The carbonyl carbon is electrophilic. Nucleophiles add there.",
				"Aldehydes oxidise easily. Ketones do not, under the same mild tests.",
				"Carboxylic acids are acidic because the carboxylate ion spreads the charge."
			], {
				name: "Carboxyl group",
				expr: "−COOH"
			}),
			ch("amines", "Amines", "Organic chemistry", [
				"Amines are basic because the nitrogen has a lone pair.",
				"In water, aliphatic amines are stronger bases than ammonia. Aniline is weaker.",
				"Hinsberg’s test separates primary, secondary, and tertiary amines."
			]),
			ch("biomolecules", "Biomolecules", "Organic chemistry", [
				"Glucose is an aldohexose. Its ring form matters in sucrose, starch, and cellulose.",
				"Proteins are amino-acid polymers. Denaturation spoils the shape, not always the sequence.",
				"DNA base pairing is A with T, and G with C."
			])
		],
		maths: [
			ch("relations-and-functions", "Relations and Functions", "Relations and functions", [
				"Reflexive, symmetric, and transitive together make an equivalence relation.",
				"An equivalence relation partitions the set into classes.",
				"A function is invertible only when it is one-one and onto."
			]),
			ch("inverse-trigonometric-functions", "Inverse Trigonometric Functions", "Relations and functions", [
				"sin⁻¹, cos⁻¹, and tan⁻¹ return angles in a chosen principal range.",
				"They are not the reciprocals. 1/sin θ is cosec θ, not sin⁻¹ θ.",
				"Domain and range are half the marks. Learn them with the graph."
			], {
				name: "Principal value",
				expr: "sin⁻¹(sin θ) = θ only inside the principal range"
			}),
			ch("matrices", "Matrices", "Algebra", [
				"A matrix is a rectangular array. Order is rows by columns.",
				"Addition needs the same order. Multiplication needs the inner dimensions to match.",
				"Matrix multiplication is not commutative. AB and BA can both exist and still differ."
			], {
				name: "Order of a product",
				expr: "(m × n)(n × p) = m × p"
			}),
			ch("determinants", "Determinants", "Algebra", [
				"A determinant is a number computed from a square matrix.",
				"If two rows are equal, the determinant is zero and the matrix cannot be inverted.",
				"Cramer’s rule solves a linear system when the coefficient determinant is not zero."
			], {
				name: "2 × 2 determinant",
				expr: "|a b; c d| = ad − bc"
			}),
			ch("continuity-and-differentiability", "Continuity and Differentiability", "Calculus", [
				"A function is continuous at a point when the limit equals the value.",
				"Differentiable functions are continuous. Continuous functions need not be differentiable.",
				"The chain rule differentiates a function of a function."
			], {
				name: "Chain rule",
				expr: "dy/dx = (dy/du) (du/dx)"
			}),
			ch("application-of-derivatives", "Application of Derivatives", "Calculus", [
				"The derivative is a slope, and also a rate of change.",
				"f′ = 0 or undefined marks candidates for a local maximum or minimum.",
				"Increasing on an interval means f′ ≥ 0 there, with care at isolated zeros."
			], {
				name: "Second-derivative test",
				expr: "f″ < 0 at a stationary point → local maximum"
			}),
			ch("integrals", "Integrals", "Calculus", [
				"An indefinite integral is a family of antiderivatives, plus C.",
				"Substitution and parts are the two methods to have fluent.",
				"The definite integral is a limit of sums, and also F(b) − F(a)."
			], {
				name: "Fundamental theorem",
				expr: "∫ₐᵇ f(x) dx = F(b) − F(a)"
			}),
			ch("application-of-integrals", "Application of Integrals", "Calculus", [
				"Area under a curve is a definite integral of the upper function minus the lower.",
				"Sketch the region before you write the limits.",
				"If the curves cross, split the integral at the crossing."
			], {
				name: "Area between curves",
				expr: "A = ∫ [y_upper − y_lower] dx"
			}),
			ch("differential-equations", "Differential Equations", "Calculus", [
				"The order is the highest derivative present. The degree is the power of that derivative, once the equation is polynomial in derivatives.",
				"Variable-separable equations are rearranged so each variable sits with its own differential.",
				"A general solution has as many arbitrary constants as the order."
			], {
				name: "Separable form",
				expr: "dy/dx = g(x) h(y)"
			}),
			ch("vector-algebra", "Vector Algebra", "Vectors and three dimensions", [
				"A vector has magnitude and direction. A scalar has only magnitude.",
				"The dot product is |a| |b| cos θ. The cross product is |a| |b| sin θ, perpendicular to both.",
				"Collinear vectors are scalar multiples of one another."
			], {
				name: "Dot product",
				expr: "a · b = |a| |b| cos θ"
			}),
			ch("three-dimensional-geometry", "Three Dimensional Geometry", "Vectors and three dimensions", [
				"A line in space needs a point and a direction vector.",
				"A plane needs a point and a normal vector.",
				"The angle between two planes is the angle between their normals."
			], {
				name: "Plane",
				expr: "a(x − x₀) + b(y − y₀) + c(z − z₀) = 0"
			}),
			ch("linear-programming", "Linear Programming", "Linear programming", [
				"The feasible region is the overlap of all the constraints, including x ≥ 0, y ≥ 0 when they apply.",
				"For a linear objective, the optimum is at a corner of that region.",
				"Draw the lines, shade the allowed side, then test the corners."
			]),
			ch("probability", "Probability", "Probability", [
				"Conditional probability is the chance of A given that B has already happened.",
				"Independent events satisfy P(A and B) = P(A) P(B).",
				"Bayes’ theorem reverses a conditional probability when you know the partition."
			], {
				name: "Conditional probability",
				expr: "P(A|B) = P(A ∩ B) / P(B)"
			})
		],
		biology: [
			ch("sexual-reproduction-in-flowering-plants", "Sexual Reproduction in Flowering Plants", "Reproduction", [
				"The stamen makes pollen. The carpel holds the ovule.",
				"Double fertilisation is special to angiosperms: one fusion makes the zygote, one makes the endosperm.",
				"A seed is a packaged embryo with food. A fruit is a ripened ovary."
			]),
			ch("human-reproduction", "Human Reproduction", "Reproduction", [
				"Gametogenesis makes haploid sperm and ova by meiosis.",
				"Fertilisation usually happens in the oviduct. Implantation is in the uterus.",
				"The menstrual cycle is a coordinated change in the ovary and the endometrium."
			]),
			ch("reproductive-health", "Reproductive Health", "Reproduction", [
				"Reproductive health covers contraception, infertility care, and safe pregnancy.",
				"Barrier, hormonal, and surgical methods prevent pregnancy in different ways.",
				"Sexually transmitted infections are part of this chapter, not a footnote."
			]),
			ch("principles-of-inheritance", "Principles of Inheritance and Variation", "Genetics and evolution", [
				"Mendel’s factors come in pairs and segregate at gamete formation.",
				"A dihybrid cross shows independent assortment when genes are unlinked.",
				"Linkage, sex linkage, and chromosomal disorders are the exceptions to learn on purpose."
			], {
				name: "Monohybrid genotypic ratio",
				expr: "1 : 2 : 1"
			}),
			ch("molecular-basis-of-inheritance", "Molecular Basis of Inheritance", "Genetics and evolution", [
				"DNA is a double helix, the two strands running in opposite directions.",
				"Replication is semi-conservative. Each new double helix keeps one old strand.",
				"Transcription makes RNA. Translation reads codons into amino acids."
			]),
			ch("evolution", "Evolution", "Genetics and evolution", [
				"Natural selection keeps heritable variants that leave more offspring.",
				"Homologous organs share a plan. Analogous organs share a job.",
				"Hardy–Weinberg describes a population that is not evolving."
			], {
				name: "Hardy–Weinberg",
				expr: "p² + 2 p q + q² = 1"
			}),
			ch("human-health-and-disease", "Human Health and Disease", "Biology in human welfare", [
				"Health is more than the absence of a named disease.",
				"Pathogens, lifestyle, and immunity are the three threads of the chapter.",
				"Vaccination teaches the immune system before the real infection arrives."
			]),
			ch("microbes-in-human-welfare", "Microbes in Human Welfare", "Biology in human welfare", [
				"Microbes make curd, bread, alcohol, antibiotics, and biogas.",
				"They are also used to treat sewage.",
				"A microbe is not automatically a pathogen. Most of this chapter is about the useful ones."
			]),
			ch("biotechnology-principles", "Biotechnology: Principles and Processes", "Biotechnology", [
				"Recombinant DNA puts a gene of interest into a vector.",
				"Restriction enzymes cut. Ligase joins. A host then copies the construct.",
				"PCR amplifies a chosen DNA sequence through repeated temperature cycles."
			]),
			ch("biotechnology-applications", "Biotechnology and its Applications", "Biotechnology", [
				"Genetically modified crops are bred for a trait such as insect resistance.",
				"Insulin produced by bacteria is a medical application of the same idea.",
				"Ethics, patents, and biosafety are part of the syllabus, not an afterthought."
			]),
			ch("organisms-and-populations", "Organisms and Populations", "Ecology", [
				"An organism’s niche is its role, not merely its address.",
				"Populations grow, shrink, or stabilise depending on births, deaths, and movement.",
				"Mutualism, competition, predation, and parasitism are interactions between species."
			]),
			ch("ecosystem", "Ecosystem", "Ecology", [
				"Energy enters most ecosystems as sunlight and leaves as heat.",
				"A food chain transfers energy. A food web is the honest picture.",
				"Pyramids of number, biomass, and energy summarise who stands on whom."
			]),
			ch("biodiversity-and-conservation", "Biodiversity and Conservation", "Ecology", [
				"Biodiversity is variety of genes, species, and ecosystems.",
				"Loss comes from habitat destruction, overuse, invasives, and a changing climate.",
				"Conservation is in situ, in the wild, and ex situ, in zoos, banks, and gardens."
			])
		]
	}
};
function ch(slug, title, part, points, formula, sample) {
	return {
		slug,
		title,
		part,
		points,
		formula,
		sample
	};
}
function isGrade(value) {
	return value === "11" || value === "12";
}
function isSubject(value) {
	return SUBJECTS.some((subject) => subject.id === value);
}
function getSubject(id) {
	return SUBJECTS.find((subject) => subject.id === id);
}
function chaptersFor(grade, subject) {
	return BOOKS[grade][subject];
}
function getChapter(grade, subject, slug) {
	if (!isGrade(grade) || !isSubject(subject)) return void 0;
	return BOOKS[grade][subject].find((chapter) => chapter.slug === slug);
}
function countChapters(grade, subject) {
	return BOOKS[grade][subject].length;
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-CRcuYtYe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var pdf_worker_min_default = "/assets/pdf.worker.min-CIqJB0yW.mjs";
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 text-base font-semibold transition-colors duration-200 disabled:opacity-50", {
	variants: {
		variant: {
			pen: "bg-pen text-paper hover:bg-ink",
			line: "border border-line bg-sheet text-ink hover:border-ink",
			ghost: "bg-transparent text-ink hover:bg-paper-deep"
		},
		size: {
			md: "px-4",
			icon: "size-11 px-0"
		}
	},
	defaultVariants: {
		variant: "pen",
		size: "md"
	}
});
function Button({ className, variant, size, asChild = false, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		type: asChild ? void 0 : type,
		...props
	});
}
var useReader = create((set) => ({
	doc: null,
	openDoc: (doc) => set({ doc: {
		...doc,
		id: crypto.randomUUID(),
		bytes: doc.bytes.slice()
	} }),
	closeDoc: () => set({ doc: null })
}));
var ZOOMS = [
	1,
	1.25,
	1.5,
	2
];
function PdfStage() {
	const doc = useReader((state) => state.doc);
	const closeDoc = useReader((state) => state.closeDoc);
	if (!doc) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {
		doc,
		onClose: closeDoc
	}, doc.id);
}
function Stage({ doc, onClose }) {
	const scrollerRef = (0, import_react.useRef)(null);
	const [pdf, setPdf] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [status, setStatus] = (0, import_react.useState)("Reading the PDF…");
	const [sizes, setSizes] = (0, import_react.useState)(null);
	const [frameWidth, setFrameWidth] = (0, import_react.useState)(0);
	const [zoomIndex, setZoomIndex] = (0, import_react.useState)(0);
	const [current, setCurrent] = (0, import_react.useState)(1);
	const [guard, setGuard] = (0, import_react.useState)(null);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previous;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key === "Escape") onClose();
			if ((event.ctrlKey || event.metaKey) && (event.key === "s" || event.key === "p")) {
				event.preventDefault();
				setGuard("View only. Downloading and printing are turned off.");
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);
	(0, import_react.useEffect)(() => {
		if (!guard) return;
		const id = window.setTimeout(() => setGuard(null), 2600);
		return () => window.clearTimeout(id);
	}, [guard]);
	(0, import_react.useEffect)(() => {
		const el = scrollerRef.current;
		if (!el) return;
		const measure = () => setFrameWidth(el.clientWidth);
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(el);
		return () => observer.disconnect();
	}, [pdf]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		let loadingTask = null;
		setPdf(null);
		setSizes(null);
		setError(null);
		setStatus("Converting the PDF into HTML pages…");
		(async () => {
			try {
				const pdfjs = await import("../_libs/pdfjs-dist.mjs").then((n) => n.t);
				pdfjs.GlobalWorkerOptions.workerSrc = pdf_worker_min_default;
				loadingTask = pdfjs.getDocument({ data: doc.bytes.slice() });
				const next = await loadingTask.promise;
				if (cancelled) return;
				setPdf(next);
				setStatus(`Preparing ${next.numPages} ${next.numPages === 1 ? "page" : "pages"}…`);
				const nextSizes = [];
				for (let index = 1; index <= next.numPages; index += 1) {
					const page = await next.getPage(index);
					const viewport = page.getViewport({ scale: 1 });
					nextSizes.push({
						w: viewport.width,
						h: viewport.height
					});
					page.cleanup();
					if (cancelled) return;
					if (index % 20 === 0) setStatus(`Preparing page ${index} of ${next.numPages}…`);
				}
				if (!cancelled) {
					setSizes(nextSizes);
					setStatus("");
				}
			} catch (cause) {
				if (cancelled) return;
				const name = cause instanceof Error ? cause.name : "";
				if (name === "PasswordException") setError("This PDF is locked with a password. Sutra only opens unprotected files.");
				else if (name === "InvalidPDFException") setError("That file could not be read as a PDF.");
				else setError("The PDF could not be converted. Try another file.");
				setStatus("");
			}
		})();
		return () => {
			cancelled = true;
			loadingTask?.destroy();
		};
	}, [doc]);
	const zoom = ZOOMS[zoomIndex] ?? 1;
	const column = frameWidth > 32 ? Math.min(frameWidth, 860) - 24 : 0;
	const cssWidth = column > 0 ? column * zoom : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-40 flex flex-col bg-paper text-ink",
		onContextMenu: (event) => event.preventDefault(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex min-h-14 items-center gap-1 border-b border-line bg-paper px-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Close the reader",
						onClick: onClose,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { "aria-hidden": "true" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "min-w-0 flex-1 truncate text-sm",
						children: doc.title
					}),
					pdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "shrink-0 text-sm tabular-nums text-muted",
						children: [
							current,
							"/",
							pdf.numPages
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Zoom out",
						disabled: zoomIndex === 0,
						onClick: () => setZoomIndex((value) => Math.max(0, value - 1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { "aria-hidden": "true" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Zoom in",
						disabled: zoomIndex === ZOOMS.length - 1,
						onClick: () => setZoomIndex((value) => Math.min(ZOOMS.length - 1, value + 1)),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { "aria-hidden": "true" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": "Search in this PDF",
						"aria-pressed": searchOpen,
						onClick: () => setSearchOpen((value) => !value),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { "aria-hidden": "true" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border-b border-line px-4 py-2 text-sm text-muted",
				children: "View only. Pages stay on screen, diagrams included. Download is off."
			}),
			guard ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "bg-pen-soft px-4 py-2 text-sm text-ink",
				role: "status",
				children: guard
			}) : null,
			searchOpen && pdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PdfSearch, { pdf }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: scrollerRef,
				className: "min-h-0 flex-1 overflow-auto",
				children: [
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto max-w-md px-5 py-10 text-lg text-ink",
						children: error
					}) : null,
					!error && status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-5 py-10 text-lg text-ink",
						role: "status",
						children: status
					}) : null,
					pdf && sizes && cssWidth > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col items-center gap-4 px-3 py-4",
						children: sizes.map((size, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PdfPage, {
							pdf,
							pageNumber: index + 1,
							cssWidth,
							aspect: size.h / size.w,
							onVisible: setCurrent
						}, `${doc.id}-${index}`))
					}) : null
				]
			})
		]
	});
}
function PdfPage({ pdf, pageNumber, cssWidth, aspect, onVisible }) {
	const holderRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const textRef = (0, import_react.useRef)(null);
	const [active, setActive] = (0, import_react.useState)(false);
	const height = cssWidth * aspect;
	(0, import_react.useEffect)(() => {
		const element = holderRef.current;
		if (!element) return;
		const observer = new IntersectionObserver(([entry]) => {
			setActive(entry.isIntersecting);
			if (entry.isIntersecting && entry.intersectionRatio > .45) onVisible(pageNumber);
		}, {
			rootMargin: "500px 0px",
			threshold: [0, .5]
		});
		observer.observe(element);
		return () => observer.disconnect();
	}, [onVisible, pageNumber]);
	(0, import_react.useEffect)(() => {
		if (!active) return;
		const canvas = canvasRef.current;
		const textLayerDiv = textRef.current;
		if (!canvas || !textLayerDiv) return;
		let cancelled = false;
		let task = null;
		let layer = null;
		(async () => {
			try {
				const pdfjs = await import("../_libs/pdfjs-dist.mjs").then((n) => n.t);
				const page = await pdf.getPage(pageNumber);
				if (cancelled) return;
				const cssScale = cssWidth / page.getViewport({ scale: 1 }).width;
				const dpr = Math.min(window.devicePixelRatio || 1, 2);
				const viewport = page.getViewport({ scale: cssScale * dpr });
				const cssViewport = page.getViewport({ scale: cssScale });
				canvas.width = Math.floor(viewport.width);
				canvas.height = Math.floor(viewport.height);
				canvas.style.width = `${cssViewport.width}px`;
				canvas.style.height = `${cssViewport.height}px`;
				task = page.render({
					canvas,
					viewport
				});
				try {
					await task.promise;
				} catch (cause) {
					if (cancelled || cause instanceof Error && cause.name === "RenderingCancelledException") return;
					return;
				}
				if (cancelled) return;
				textLayerDiv.replaceChildren();
				textLayerDiv.style.setProperty("--scale-factor", String(cssViewport.scale));
				const content = await page.getTextContent();
				if (cancelled) return;
				layer = new pdfjs.TextLayer({
					textContentSource: content,
					container: textLayerDiv,
					viewport: cssViewport
				});
				await layer.render();
			} catch {}
		})();
		return () => {
			cancelled = true;
			task?.cancel();
			layer?.cancel();
		};
	}, [
		active,
		cssWidth,
		pageNumber,
		pdf
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		ref: holderRef,
		id: `pdf-page-${pageNumber}`,
		className: "pdf-sheet relative scroll-mt-16 border border-line bg-sheet",
		style: {
			width: cssWidth,
			height,
			["--scale-factor"]: 1
		},
		"aria-label": `Page ${pageNumber}`,
		children: active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			className: "absolute top-0 left-0"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: textRef,
			className: "textLayer"
		})] }) : null
	});
}
function PdfSearch({ pdf }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [hits, setHits] = (0, import_react.useState)([]);
	const [note, setNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const needle = query.trim().toLowerCase();
		if (needle.length < 2) {
			setHits([]);
			setNote(needle.length === 0 ? "" : "Type at least two letters.");
			return;
		}
		let cancelled = false;
		setNote("Searching…");
		(async () => {
			const found = [];
			for (let index = 1; index <= pdf.numPages; index += 1) {
				if (cancelled) return;
				const page = await pdf.getPage(index);
				const text = (await page.getTextContent()).items.map((item) => "str" in item ? item.str : "").join(" ");
				const at = text.toLowerCase().indexOf(needle);
				if (at >= 0) {
					const start = Math.max(0, at - 36);
					found.push({
						page: index,
						snippet: text.slice(start, at + needle.length + 48).trim()
					});
				}
				page.cleanup();
				if (found.length >= 24) break;
			}
			if (cancelled) return;
			setHits(found);
			setNote(found.length === 0 ? "No match in this PDF." : `${found.length} place${found.length === 1 ? "" : "s"}`);
		})();
		return () => {
			cancelled = true;
		};
	}, [pdf, query]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-b border-line bg-sheet px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "sr-only",
				htmlFor: "pdf-search",
				children: "Search words in this PDF"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: "pdf-search",
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Search words",
				className: "min-h-11 w-full border border-line bg-paper px-3 text-ink"
			}),
			note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: note
			}) : null,
			hits.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 flex max-h-40 flex-col gap-1 overflow-auto",
				children: hits.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "w-full px-2 py-2 text-left text-sm hover:bg-paper-deep",
					onClick: () => {
						document.getElementById(`pdf-page-${hit.page}`)?.scrollIntoView({
							behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
							block: "start"
						});
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-pen",
						children: [
							"Page ",
							hit.page,
							". "
						]
					}), hit.snippet]
				}) }, `${hit.page}-${hit.snippet}`))
			}) : null
		]
	});
}
var styles_default = "/assets/styles-DdtFxYWA.css";
var Route$3 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Sutra — Class 11 and 12 PCMB" },
			{
				name: "description",
				content: "Read Class 11 and 12 Physics, Chemistry, Mathematics and Biology. PDFs open as HTML pages, diagrams included, with no download."
			},
			{
				name: "theme-color",
				content: "#f4f0e6"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "bg-paper text-ink font-serif antialiased",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PdfStage, {})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
var $$splitComponentImporter$2 = () => import("./routes-BckBj3me.mjs");
var Route$2 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./c._grade._subject-DBJk7FG2.mjs");
var Route$1 = createFileRoute("/c/$grade/$subject")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: ({ params }) => ({ meta: [{ title: pageTitle(params.grade, params.subject) }] })
});
function pageTitle(grade, subject) {
	const meta = getSubject(subject);
	if (!meta || !isGrade(grade)) return "Sutra";
	return `Class ${grade} ${meta.label} · Sutra`;
}
var $$splitComponentImporter = () => import("./read._grade._subject._slug-CDZJelya.mjs");
var Route = createFileRoute("/read/$grade/$subject/$slug")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: ({ params }) => {
		const chapter = getChapter(params.grade, params.subject, params.slug);
		const subject = getSubject(params.subject);
		return { meta: [{ title: chapter && subject ? `${chapter.title} · Class ${params.grade} ${subject.label} · Sutra` : "Sutra" }] };
	}
});
var rootRouteChildren = {
	IndexRoute: Route$2.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$3
	}),
	CGradeSubjectRoute: Route$1.update({
		id: "/c/$grade/$subject",
		path: "/c/$grade/$subject",
		getParentRoute: () => Route$3
	}),
	ReadGradeSubjectSlugRoute: Route.update({
		id: "/read/$grade/$subject/$slug",
		path: "/read/$grade/$subject/$slug",
		getParentRoute: () => Route$3
	})
};
var routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		defaultNotFoundComponent: NotFound
	});
}
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-4 px-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl text-ink",
			children: "That page is not on the shelf."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			className: "text-lg text-pen",
			children: "Back to the library"
		})]
	});
}
//#endregion
export { Button as a, countChapters as c, isGrade as d, isSubject as f, useReader as i, getChapter as l, Route as n, SUBJECTS as o, Route$1 as r, chaptersFor as s, router_exports as t, getSubject as u };
