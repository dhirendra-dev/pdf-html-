import type { DiagramId } from "@/components/diagrams";

export type Block =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "formula"; name: string; expr: string }
  | { type: "note"; text: string }
  | { type: "example"; title: string; prompt: string; steps: string[] }
  | { type: "diagram"; id: DiagramId; caption: string };

export const lessons: Record<string, Block[]> = {
  "11/physics/units-and-measurements": [
    {
      type: "p",
      text: "Every later chapter borrows the habits of this one. A reading is not a naked number. It is a number, a unit, and an honesty about how rough the instrument was.",
    },
    {
      type: "h",
      text: "What a reading contains",
    },
    {
      type: "ul",
      items: [
        "The numerical value tells how many of the unit you counted.",
        "The unit tells what you counted. 2.50 cm is not 2.50.",
        "The least count is the smallest division the instrument can show. You cannot honestly claim a finer reading.",
      ],
    },
    {
      type: "diagram",
      id: "scale",
      caption: "Figure. A scale whose smallest mark is 1 mm. The indicated reading is 2.50 cm, so the absolute error is taken as 0.01 cm.",
    },
    {
      type: "h",
      text: "Errors that travel into the answer",
    },
    {
      type: "p",
      text: "Absolute error has the same unit as the quantity. Relative error is absolute error divided by the measured value, and it has no unit. Percentage error is the relative error written as a percent.",
    },
    {
      type: "formula",
      name: "Product or quotient",
      expr: "ΔZ / Z = ΔA / A + ΔB / B",
    },
    {
      type: "note",
      text: "When a quantity is raised to a power, multiply the relative error by that power. A squared length is twice as relatively uncertain as the length itself.",
    },
    {
      type: "example",
      title: "Worked reading",
      prompt: "A rod is measured as 2.50 cm on a scale of least count 0.01 cm. Find the percentage error.",
      steps: [
        "Absolute error ΔL = 0.01 cm.",
        "Relative error = 0.01 / 2.50 = 0.004.",
        "Percentage error = 0.004 × 100 = 0.40%.",
      ],
    },
    {
      type: "p",
      text: "Dimensional analysis will catch an equation whose two sides are different kinds of quantity. It will not catch a missing factor of 2, because a pure number has no dimension.",
    },
  ],
  "11/chemistry/structure-of-atom": [
    {
      type: "p",
      text: "The atom is mostly empty, with almost all of its mass in a nucleus far smaller than the atom itself. The electrons are what chemistry actually uses.",
    },
    {
      type: "diagram",
      id: "atom",
      caption: "Figure. Bohr orbits for a one-electron atom. The nucleus holds the positive charge. Each shell is labelled by the principal quantum number n.",
    },
    {
      type: "h",
      text: "What Bohr got right, and where he stops",
    },
    {
      type: "ul",
      items: [
        "Angular momentum on an allowed orbit is a whole multiple of h / 2π.",
        "The electron loses or gains energy only when it changes orbit, as a photon.",
        "The energies for hydrogen are Eₙ = −13.6 / n² electronvolts.",
        "A second electron spoils the simple picture. Real atoms need orbitals, not fixed rings.",
      ],
    },
    {
      type: "formula",
      name: "Hydrogen levels",
      expr: "Eₙ = −13.6 / n² eV",
    },
    {
      type: "example",
      title: "A jump you can compute",
      prompt: "Find the energy of the electron in the second orbit of hydrogen.",
      steps: [
        "n = 2, so n² = 4.",
        "E₂ = −13.6 / 4 = −3.4 eV.",
        "It is higher (less negative) than E₁ = −13.6 eV, so the electron is less tightly held.",
      ],
    },
    {
      type: "note",
      text: "The four quantum numbers are n, l, mₗ and mₛ. Pauli’s rule: no two electrons in one atom have the same set of all four.",
    },
  ],
  "11/maths/straight-lines": [
    {
      type: "p",
      text: "A straight line is fixed once you know its tilt and where it stands. Slope is the tilt. An intercept says where it cuts an axis.",
    },
    {
      type: "diagram",
      id: "line",
      caption: "Figure. The line through (0, 2) and (3, 0). Slope is rise over run = −2 / 3.",
    },
    {
      type: "h",
      text: "Forms worth keeping",
    },
    {
      type: "ul",
      items: [
        "Slope from two points: m = (y₂ − y₁) / (x₂ − x₁).",
        "Point–slope: y − y₁ = m (x − x₁).",
        "Intercept: x/a + y/b = 1.",
        "General: ax + by + c = 0. Parallel lines share a and b. Perpendicular lines have slopes multiplying to −1.",
      ],
    },
    {
      type: "formula",
      name: "Distance from a point to a line",
      expr: "d = |a x₀ + b y₀ + c| / √(a² + b²)",
    },
    {
      type: "example",
      title: "Write the equation",
      prompt: "The line cuts the y-axis at 2 and the x-axis at 3. Find its equation.",
      steps: [
        "Slope m = (0 − 2) / (3 − 0) = −2/3.",
        "Using the y-intercept: y = (−2/3) x + 2.",
        "Clear the fraction: 2x + 3y − 6 = 0.",
      ],
    },
  ],
  "11/biology/cell-the-unit-of-life": [
    {
      type: "p",
      text: "The cell is the smallest unit that is fully alive. Anything smaller — a virus, a mitochondrion on its own — depends on a cell to finish the job.",
    },
    {
      type: "diagram",
      id: "cell",
      caption: "Figure. An animal cell, simplified. The plasma membrane is the boundary. The nucleus keeps the DNA. Mitochondria release energy. The Golgi stack packages material for dispatch.",
    },
    {
      type: "h",
      text: "Three comparisons that exams return to",
    },
    {
      type: "ul",
      items: [
        "Prokaryotic cells have no true nucleus and no membrane-bound organelles. Eukaryotic cells have both.",
        "Plant cells add a cell wall, a large vacuole, and chloroplasts. Animal cells do not.",
        "Ribosomes make protein in both kinds of cell. They are not membrane-bound.",
      ],
    },
    {
      type: "note",
      text: "When you label a diagram, the line should touch the structure, not hover near it. A label that misses the membrane is marked as a miss.",
    },
    {
      type: "p",
      text: "The nucleus is a double membrane with pores. Mitochondria have their own small DNA and make ATP. The endoplasmic reticulum is a fold of membrane: rough when ribosomes sit on it, smooth when they do not. The Golgi apparatus receives, modifies, and ships.",
    },
  ],
  "12/physics/electric-charges-and-fields": [
    {
      type: "p",
      text: "Charge is the property that electric force answers to. It is conserved in every ordinary process, and it comes in whole multiples of the elementary charge.",
    },
    {
      type: "diagram",
      id: "field",
      caption: "Figure. Field lines of a positive point charge. They leave the charge and do not cross. Where lines are closer, the field is stronger.",
    },
    {
      type: "formula",
      name: "Coulomb’s law",
      expr: "F = (1 / 4πε₀) |q₁ q₂| / r²",
    },
    {
      type: "ul",
      items: [
        "Like charges repel. Unlike charges attract. The force is along the line joining them.",
        "The electric field is the force on a unit positive test charge. Its unit is newton per coulomb.",
        "Field lines begin on positive charge and end on negative charge. They never cross.",
        "q = n e, with e = 1.6 × 10⁻¹⁹ C. You cannot have half an electron of charge in ordinary matter.",
      ],
    },
    {
      type: "example",
      title: "Two microcoulombs",
      prompt: "Find the force between 1 μC and 1 μC placed 10 cm apart in vacuum. Take 1/(4πε₀) = 9 × 10⁹.",
      steps: [
        "r = 0.10 m, so r² = 0.01.",
        "q₁ q₂ = 10⁻¹².",
        "F = 9 × 10⁹ × 10⁻¹² / 0.01 = 0.90 N. The charges are like, so the force is repulsive.",
      ],
    },
  ],
  "12/chemistry/electrochemistry": [
    {
      type: "p",
      text: "A cell is a redox reaction pulled apart in space, so the electrons have to travel through a wire. That detour is the current.",
    },
    {
      type: "diagram",
      id: "voltaic",
      caption: "Figure. A zinc–copper cell. Zinc is oxidised at the anode. Copper ions are reduced at the cathode. Electrons in the wire run from zinc toward copper. The salt bridge keeps the beakers electrically neutral.",
    },
    {
      type: "formula",
      name: "From standard reduction potentials",
      expr: "E°cell = E°cathode − E°anode",
    },
    {
      type: "example",
      title: "The Daniell value",
      prompt: "E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V. Find E°cell when zinc is the anode.",
      steps: [
        "Cathode is copper, anode is zinc.",
        "E°cell = 0.34 − (−0.76) = 1.10 V.",
        "The positive value means the reaction, as written with zinc oxidised, is spontaneous under standard conditions.",
      ],
    },
    {
      type: "note",
      text: "The Nernst equation lowers or raises this voltage when concentrations are not 1 M. A concentrated reactant side pushes the cell voltage up.",
    },
  ],
  "12/maths/matrices": [
    {
      type: "p",
      text: "A matrix is a way of writing a linear rule. Its columns say where the basis vectors go. Multiplication is composition of those rules, which is why order matters.",
    },
    {
      type: "diagram",
      id: "transform",
      caption: "Figure. A matrix sends the unit square to a parallelogram. The determinant is the factor by which area changes, including a sign for a flip.",
    },
    {
      type: "ul",
      items: [
        "Order is rows by columns. A 2 × 3 matrix is not a 3 × 2 matrix.",
        "Add only when the orders match, entry by entry.",
        "The product AB exists when the columns of A equal the rows of B.",
        "AB and BA are different rules. Do not cancel a matrix from both sides unless you multiply by an inverse, on the same side.",
      ],
    },
    {
      type: "formula",
      name: "When the product exists",
      expr: "(m × n) (n × p) = m × p",
    },
    {
      type: "example",
      title: "One column, moved",
      prompt: "A = [[1, 2], [0, 1]]. Find A times the column (0, 1).",
      steps: [
        "The product is a 2 × 1 column.",
        "First entry: 1×0 + 2×1 = 2.",
        "Second entry: 0×0 + 1×1 = 1. So (0, 1) goes to (2, 1).",
      ],
    },
  ],
  "12/biology/molecular-basis-of-inheritance": [
    {
      type: "p",
      text: "Inheritance at the molecular scale is a sequence of bases, copied, then read. The shape of the molecule is what makes the copying possible.",
    },
    {
      type: "diagram",
      id: "helix",
      caption: "Figure. DNA as two antiparallel strands. One runs 5′ to 3′ while its partner runs 3′ to 5′. Adenine pairs with thymine. Guanine pairs with cytosine.",
    },
    {
      type: "h",
      text: "The three processes",
    },
    {
      type: "ul",
      items: [
        "Replication copies DNA before a cell divides. Each daughter double helix keeps one parental strand. That is the semi-conservative result.",
        "Transcription makes an RNA copy of a gene. In eukaryotes the primary transcript is edited before it leaves the nucleus.",
        "Translation reads the RNA three bases at a time. Each codon names an amino acid, or a stop.",
      ],
    },
    {
      type: "note",
      text: "A with T is held by two hydrogen bonds. G with C is held by three. A DNA richer in G and C takes more heat to separate.",
    },
    {
      type: "p",
      text: "The genetic code is degenerate: several codons can name the same amino acid. It is read continuously, without commas, from a fixed start. The same codon means the same amino acid in almost every organism.",
    },
  ],
};

export function lessonFor(grade: string, subject: string, slug: string): Block[] | undefined {
  return lessons[`${grade}/${subject}/${slug}`];
}
