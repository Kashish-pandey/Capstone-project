export const learner = {
  name: 'Ananya Rao',
  role: 'Senior Statistical Officer',
  department: 'Ministry of Statistics & Programme Implementation',
}

export const competencyDomains = [
  { name: 'Statistical Methods', current: 72, target: 85 },
  { name: 'Programming & Analytics', current: 48, target: 80 },
  { name: 'Digital Governance', current: 68, target: 82 },
  { name: 'AI & Machine Learning', current: 39, target: 70 },
  { name: 'Communication & Leadership', current: 76, target: 85 },
]

export const competencies = [
  { name: 'Survey Design', domain: 'Statistical', score: 76, target: 85, date: '12 Aug 2025' },
  { name: 'Survey Sampling', domain: 'Statistical', score: 54, target: 82, date: '12 Aug 2025' },
  { name: 'National Accounts', domain: 'Statistical', score: 72, target: 80, date: '04 Jul 2025' },
  { name: 'Price Statistics', domain: 'Statistical', score: 68, target: 80, date: '04 Jul 2025' },
  { name: 'Labour Statistics', domain: 'Statistical', score: 67, target: 78, date: '04 Jul 2025' },
  { name: 'Agricultural Statistics', domain: 'Statistical', score: 60, target: 78, date: '04 Jul 2025' },
  { name: 'Industrial Statistics', domain: 'Statistical', score: 68, target: 80, date: '04 Jul 2025' },
  { name: 'SDG Indicators', domain: 'Statistical', score: 72, target: 82, date: '18 Jun 2025' },
  { name: 'Metadata Standards', domain: 'Statistical', score: 69, target: 80, date: '18 Jun 2025' },
  { name: 'Data Quality Frameworks', domain: 'Statistical', score: 71, target: 85, date: '18 Jun 2025' },
  { name: 'Python', domain: 'Technical', score: 42, target: 80, date: '12 Aug 2025' },
  { name: 'R', domain: 'Technical', score: 64, target: 75, date: '18 Jun 2025' },
  { name: 'SQL', domain: 'Technical', score: 61, target: 78, date: '18 Jun 2025' },
  { name: 'Stata', domain: 'Technical', score: 65, target: 75, date: '18 Jun 2025' },
  { name: 'SPSS', domain: 'Technical', score: 64, target: 76, date: '18 Jun 2025' },
  { name: 'SAS', domain: 'Technical', score: 62, target: 75, date: '18 Jun 2025' },
  { name: 'GIS', domain: 'Technical', score: 55, target: 72, date: '18 Jun 2025' },
  { name: 'Data Visualization', domain: 'Technical', score: 58, target: 78, date: '12 Aug 2025' },
  { name: 'AI/ML', domain: 'Technical', score: 39, target: 70, date: '12 Aug 2025' },
  { name: 'Cloud Computing', domain: 'Technical', score: 66, target: 78, date: '18 Jun 2025' },
  { name: 'APIs', domain: 'Technical', score: 62, target: 75, date: '18 Jun 2025' },
  { name: 'Open Data', domain: 'Technical', score: 60, target: 75, date: '18 Jun 2025' },
  { name: 'Cybersecurity', domain: 'Digital Governance', score: 62, target: 80, date: '02 Aug 2025' },
  { name: 'Data Privacy', domain: 'Digital Governance', score: 74, target: 82, date: '02 Aug 2025' },
  { name: 'Digital Signatures', domain: 'Digital Governance', score: 74, target: 82, date: '02 Aug 2025' },
  { name: 'Government Cloud', domain: 'Digital Governance', score: 66, target: 78, date: '02 Aug 2025' },
  { name: 'Digital Public Infrastructure', domain: 'Digital Governance', score: 68, target: 78, date: '02 Aug 2025' },
  { name: 'Leadership', domain: 'Behavioural', score: 77, target: 85, date: '24 Jul 2025' },
  { name: 'Communication', domain: 'Behavioural', score: 79, target: 85, date: '24 Jul 2025' },
  { name: 'Project Management', domain: 'Behavioural', score: 66, target: 80, date: '24 Jul 2025' },
  { name: 'Ethics', domain: 'Behavioural', score: 80, target: 85, date: '24 Jul 2025' },
  { name: 'Decision Making', domain: 'Behavioural', score: 73, target: 82, date: '24 Jul 2025' },
  { name: 'Change Management', domain: 'Behavioural', score: 65, target: 80, date: '24 Jul 2025' },
]

export const courses = [
  { id: 1, title: 'Python for Official Statistics', provider: 'iGOT Karmayogi', domain: 'Programming & Analytics', level: 'Intermediate', hours: 12, description: 'Apply Python to data preparation, statistical analysis and reproducible workflows.', progress: 35, tag: 'Recommended' },
  { id: 2, title: 'Survey Sampling: Concepts & Practice', provider: 'NSSTA Recommended', domain: 'Statistical Methods', level: 'Intermediate', hours: 8, description: 'Explore sampling frames, probability designs, estimation and field considerations.', progress: 0, tag: 'Priority' },
  { id: 3, title: 'Data Visualization for Decision Making', provider: 'iGOT Karmayogi', domain: 'Data Visualization', level: 'Beginner', hours: 6, description: 'Communicate statistical findings with clear, accessible charts and narratives.', progress: 0, tag: 'Recommended' },
  { id: 4, title: 'Cybersecurity Awareness for Officials', provider: 'Internal Learning Resource', domain: 'Digital Governance', level: 'Beginner', hours: 3, description: 'Build practical habits for protecting information and using digital services safely.', progress: 0, tag: 'Essential' },
  { id: 5, title: 'Foundations of Data Quality', provider: 'NSSTA Recommended', domain: 'Statistical Methods', level: 'Beginner', hours: 5, description: 'Understand quality dimensions and frameworks for official statistical processes.', progress: 100, tag: 'Completed' },
  { id: 6, title: 'Responsible AI in Public Systems', provider: 'iGOT Karmayogi', domain: 'AI & Machine Learning', level: 'Beginner', hours: 4, description: 'Review responsible and explainable AI principles for public-sector contexts.', progress: 0, tag: 'New' },
]

export const questions = [
  {
    prompt: 'Which sampling method gives every unit in a population a known, non-zero chance of selection?',
    options: ['Convenience sampling', 'Probability sampling', 'Quota sampling', 'Judgment sampling'],
    answer: 1,
    explanation: 'Probability sampling uses a random selection mechanism so every population unit has a known, non-zero selection probability.',
  },
  {
    prompt: 'What is the primary purpose of stratification in a sample design?',
    options: ['Remove the need for a sampling frame', 'Ensure representation of important subgroups', 'Guarantee a 100% response rate', 'Replace data validation'],
    answer: 1,
    explanation: 'Stratification divides a population into meaningful subgroups and samples within each, improving representation and often precision.',
  },
  {
    prompt: 'A sampling frame should ideally be:',
    options: ['A complete and current list of population units', 'A list of only the easiest units to contact', 'Created after results are analysed', 'The same as the final response dataset'],
    answer: 0,
    explanation: 'A good sampling frame accurately covers the target population and is current enough to support selection.',
  },
]

export const activities = [
  { icon: 'check', title: 'Completed Data Quality Foundations', time: 'Yesterday · 42 min', type: 'Learning' },
  { icon: 'play', title: 'Continued Python for Official Statistics', time: '18 Oct · 35 min', type: 'Learning' },
  { icon: 'file', title: 'Completed Statistical Methods assessment', time: '15 Oct · Score 78%', type: 'Assessment' },
]

export const progressMonthly = [
  { month: 'May', hours: 7, score: 58 },
  { month: 'Jun', hours: 11, score: 61 },
  { month: 'Jul', hours: 9, score: 65 },
  { month: 'Aug', hours: 14, score: 69 },
  { month: 'Sep', hours: 12, score: 72 },
  { month: 'Oct', hours: 16, score: 74 },
]

export const courseCompletionTrend = [
  { month: 'May', completed: 1, started: 2 },
  { month: 'Jun', completed: 2, started: 1 },
  { month: 'Jul', completed: 1, started: 2 },
  { month: 'Aug', completed: 1, started: 2 },
  { month: 'Sep', completed: 0, started: 1 },
  { month: 'Oct', completed: 1, started: 2 },
]

export const assessmentScoreTrend = [
  { month: 'May', score: 61 },
  { month: 'Jun', score: 64 },
  { month: 'Jul', score: 67 },
  { month: 'Aug', score: 70 },
  { month: 'Sep', score: 72 },
  { month: 'Oct', score: 74 },
]

export const demoUsers = [
  { name: 'Ananya Rao', department: 'MoSPI', designation: 'Senior Statistical Officer', role: 'Learner', status: 'Active', last: 'Today' },
  { name: 'Vikram Das', department: 'NSO', designation: 'Deputy Director', role: 'Learner', status: 'Active', last: 'Yesterday' },
  { name: 'Meera Nair', department: 'MoSPI', designation: 'Statistical Investigator', role: 'Learner', status: 'Inactive', last: '12 Oct 2025' },
  { name: 'Arjun Sen', department: 'NSSTA', designation: 'Training Officer', role: 'Trainer', status: 'Active', last: '18 Oct 2025' },
  { name: 'Sana Khan', department: 'MoSPI', designation: 'Assistant Director', role: 'Learner', status: 'Active', last: '16 Oct 2025' },
]

export const demoAssessments = [
  { title: 'Statistical Methods Fundamentals', questions: 20, owner: 'Learning team', status: 'Published' },
  { title: 'Data Quality & Metadata', questions: 15, owner: 'NSSTA', status: 'Draft' },
  { title: 'Cybersecurity Awareness', questions: 12, owner: 'Learning team', status: 'Published' },
]

export const adminDepartmentData = [
  { name: 'MoSPI', score: 71, learners: 82 },
  { name: 'NSO', score: 65, learners: 67 },
  { name: 'NSSTA', score: 76, learners: 48 },
  { name: 'Field offices', score: 59, learners: 55 },
]

export const flashcardSubjects = [
  {
    id: 'physics-12',
    name: 'Physics (Class 12)',
    level: 'Demo Subject · Board & Entrance Revision',
    cards: [
      {
        id: 'phy-1',
        topic: 'Electrostatics',
        front: 'State Gauss’s Law in Electrostatics and write its mathematical form.',
        back: 'The total electric flux through any closed surface equals 1/ε₀ times the net charge enclosed: Φ = ∮ E · dA = q_enclosed / ε₀.',
      },
      {
        id: 'phy-2',
        topic: 'Current Electricity',
        front: 'How does drift velocity (v_d) relate to electric current (I) in a conductor?',
        back: 'I = n · e · A · v_d, where n is free electron density, e is electron charge, and A is cross-sectional area.',
      },
      {
        id: 'phy-3',
        topic: 'Moving Charges & Magnetism',
        front: 'What is the force on a charge q moving with velocity v in a magnetic field B?',
        back: 'Lorentz magnetic force: F = q(v × B), with magnitude F = qvB sinθ. Work done by a magnetic force is always zero.',
      },
      {
        id: 'phy-4',
        topic: 'Electromagnetic Induction',
        front: 'What does Lenz’s Law state, and which conservation law does it obey?',
        back: 'The polarity of induced EMF opposes the change in magnetic flux that produces it (ε = -dΦ_B/dt). It obeys the Law of Conservation of Energy.',
      },
      {
        id: 'phy-5',
        topic: 'Ray Optics',
        front: 'Write the Lens Maker’s Formula for a thin lens of refractive index n.',
        back: '1/f = (n - 1)(1/R₁ - 1/R₂), where f is focal length and R₁, R₂ are the radii of curvature of the two surfaces.',
      },
      {
        id: 'phy-6',
        topic: 'Wave Optics',
        front: 'In Young’s Double Slit Experiment (YDSE), what is the fringe width β?',
        back: 'β = λD / d, where λ is wavelength, D is distance to the screen, and d is the separation between the two slits.',
      },
      {
        id: 'phy-7',
        topic: 'Dual Nature of Radiation',
        front: 'Write Einstein’s Photoelectric Equation.',
        back: 'K_max = hν - φ₀, where hν is incident photon energy, φ₀ (= hν₀) is work function, and K_max is maximum kinetic energy of emitted photoelectrons.',
      },
      {
        id: 'phy-8',
        topic: 'Semiconductor Electronics',
        front: 'How does a p-n junction diode behave in forward bias vs. reverse bias?',
        back: 'Forward bias: depletion layer narrows, low resistance, conducts current. Reverse bias: depletion layer widens, very high resistance, negligible minority current until breakdown.',
      },
      {
        id: 'phy-9',
        topic: 'Electrostatic Potential',
        front: 'What is the capacitance of a parallel-plate capacitor with a dielectric of constant K?',
        back: 'C = K · ε₀ · A / d, where A is plate area and d is plate separation. Inserting a dielectric increases capacitance by factor K.',
      },
      {
        id: 'phy-10',
        topic: 'Alternating Current',
        front: 'At resonance in a series LCR circuit, what is the impedance Z and resonant frequency f₀?',
        back: 'Inductive and capacitive reactances cancel (X_L = X_C), so Z = R (minimum) and current is maximum. Resonant frequency f₀ = 1 / (2π√(LC)).',
      },
      {
        id: 'phy-11',
        topic: 'Atoms & Nuclei',
        front: 'Write the radioactive decay law and the formula for half-life (T₁/₂).',
        back: 'N(t) = N₀ e^(-λt), where λ is the decay constant. Half-life T₁/₂ = ln(2) / λ ≈ 0.693 / λ.',
      },
      {
        id: 'phy-12',
        topic: 'Electromagnetic Waves',
        front: 'How are the electric field (E₀), magnetic field (B₀), and speed of light (c) related in vacuum?',
        back: 'c = E₀ / B₀ = 1 / √(μ₀ε₀) ≈ 3 × 10⁸ m/s. E and B are mutually perpendicular and both are perpendicular to wave propagation.',
      },
    ],
  },
  {
    id: 'chemistry-12',
    name: 'Chemistry (Class 12)',
    level: 'Demo Subject · Board & Entrance Revision',
    cards: [
      {
        id: 'chem-1',
        topic: 'Solutions',
        front: 'State Raoult’s Law for a solution of volatile liquids.',
        back: 'The partial vapour pressure of each volatile component is directly proportional to its mole fraction in the solution: p₁ = p₁° · x₁.',
      },
      {
        id: 'chem-2',
        topic: 'Electrochemistry',
        front: 'Write the Nernst equation for an electrode reaction at 298 K.',
        back: 'E_cell = E°_cell - (0.059 / n) log₁₀([Products] / [Reactants]), where n is the number of moles of electrons transferred.',
      },
      {
        id: 'chem-3',
        topic: 'Chemical Kinetics',
        front: 'What is the half-life (t₁/₂) of a first-order reaction, and does it depend on initial concentration?',
        back: 't₁/₂ = 0.693 / k. For a first-order reaction, half-life is independent of the initial reactant concentration [R]₀.',
      },
      {
        id: 'chem-4',
        topic: 'Aldehydes & Ketones',
        front: 'How does Tollens’ reagent distinguish between aldehydes and ketones?',
        back: 'Aldehydes reduce ammoniacal silver nitrate (Tollens’ reagent) to form a bright silver mirror; ketones generally do not react.',
      },
      {
        id: 'chem-5',
        topic: 'Coordination Compounds',
        front: 'What determines whether an octahedral complex is high-spin or low-spin in Crystal Field Theory?',
        back: 'The balance between crystal field splitting energy (Δ₀) and pairing energy (P): if Δ₀ < P → high-spin (weak field); if Δ₀ > P → low-spin (strong field).',
      },
    ],
  },
  {
    id: 'maths-12',
    name: 'Mathematics (Class 12)',
    level: 'Demo Subject · Board & Entrance Revision',
    cards: [
      {
        id: 'math-1',
        topic: 'Matrices & Determinants',
        front: 'When does a square matrix A have an inverse A⁻¹, and what is its formula?',
        back: 'A⁻¹ exists if and only if |A| ≠ 0 (non-singular). Formula: A⁻¹ = (1 / |A|) · adj(A).',
      },
      {
        id: 'math-2',
        topic: 'Integrals',
        front: 'State the Integration by Parts formula and the ILATE rule.',
        back: '∫ u · v dx = u ∫ v dx - ∫ (du/dx · ∫ v dx) dx. Choose u in order of ILATE: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential.',
      },
      {
        id: 'math-3',
        topic: 'Differential Equations',
        front: 'What is the Integrating Factor (IF) for a linear differential equation dy/dx + P(x)y = Q(x)?',
        back: 'IF = e^(∫ P(x) dx). The general solution is y · (IF) = ∫ Q(x) · (IF) dx + C.',
      },
      {
        id: 'math-4',
        topic: 'Vector Algebra',
        front: 'When are two non-zero vectors a and b perpendicular vs. parallel?',
        back: 'Perpendicular if dot product a · b = 0. Parallel (collinear) if cross product a × b = 0.',
      },
      {
        id: 'math-5',
        topic: 'Probability',
        front: 'Write Bayes’ Theorem for updating the probability of event Eᵢ given event A.',
        back: 'P(Eᵢ | A) = [P(Eᵢ) · P(A | Eᵢ)] / Σ [P(Eⱼ) · P(A | Eⱼ)].',
      },
    ],
  },
  {
    id: 'stat-methods',
    name: 'Statistical Methods',
    level: 'Core Competency',
    cards: [
      {
        id: 'stat-1',
        topic: 'Sampling',
        front: 'Why is stratified random sampling often more precise than simple random sampling?',
        back: 'Dividing the population into homogeneous strata reduces within-stratum variance, yielding a smaller standard error for the overall estimate.',
      },
      {
        id: 'stat-2',
        topic: 'Inference',
        front: 'What does a p-value represent in hypothesis testing?',
        back: 'The probability of observing a test statistic at least as extreme as the sample result, assuming the null hypothesis is true.',
      },
      {
        id: 'stat-3',
        topic: 'Distributions',
        front: 'What does the Central Limit Theorem (CLT) state?',
        back: 'For a sufficiently large sample size n, the sampling distribution of the sample mean approaches a normal distribution regardless of the population’s shape.',
      },
      {
        id: 'stat-4',
        topic: 'Regression',
        front: 'What does the coefficient of determination (R²) measure in linear regression?',
        back: 'R² represents the proportion of variance in the dependent variable explained by the independent variable(s), ranging from 0 to 1.',
      },
      {
        id: 'stat-5',
        topic: 'Descriptive Stats',
        front: 'When is the median preferred over the mean as a measure of central tendency?',
        back: 'When the distribution is heavily skewed or contains extreme outliers, because the median is resistant to extreme values.',
      },
    ],
  },
  {
    id: 'python-analytics',
    name: 'Python',
    level: 'Technical Skill',
    cards: [
      {
        id: 'py-1',
        topic: 'Data Manipulation',
        front: 'In pandas, what is the difference between .loc[] and .iloc[]?',
        back: '.loc[] selects rows/columns by label (inclusive of end slice), whereas .iloc[] selects strictly by 0-based integer position (exclusive of end slice).',
      },
      {
        id: 'py-2',
        topic: 'Reproducibility',
        front: 'Why should you set a random seed when splitting train/test datasets?',
        back: 'Setting a seed (e.g., random_state=42) ensures the same split is reproduced across runs for fair model evaluation.',
      },
      {
        id: 'py-3',
        topic: 'Data Cleaning',
        front: 'How do df.dropna() and df.fillna() differ in pandas?',
        back: 'df.dropna() removes rows or columns containing missing (NaN) values, whereas df.fillna() replaces missing values with a specified value or method (e.g., mean/ffill).',
      },
      {
        id: 'py-4',
        topic: 'Performance',
        front: 'Why is NumPy vectorization faster than a Python for-loop over arrays?',
        back: 'Vectorized operations execute in compiled C loops on contiguous typed memory, avoiding Python’s per-element interpreter and type-checking overhead.',
      },
      {
        id: 'py-5',
        topic: 'Core Syntax',
        front: 'What is a list comprehension, and when should you use a generator expression instead?',
        back: '[x*2 for x in items] builds the full list in memory; (x*2 for x in items) yields items lazily one at a time, saving memory for large sequences.',
      },
    ],
  },
  {
    id: 'sql-databases',
    name: 'SQL & Databases',
    level: 'Technical Skill',
    cards: [
      {
        id: 'sql-1',
        topic: 'Joins',
        front: 'What is the difference between INNER JOIN and LEFT JOIN?',
        back: 'INNER JOIN returns only rows with matching keys in both tables; LEFT JOIN returns all rows from the left table and matched rows (or NULLs) from the right table.',
      },
      {
        id: 'sql-2',
        topic: 'Aggregation',
        front: 'When do you use WHERE vs. HAVING in a SQL query?',
        back: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY has been applied.',
      },
      {
        id: 'sql-3',
        topic: 'Window Functions',
        front: 'How do ROW_NUMBER(), RANK(), and DENSE_RANK() handle ties?',
        back: 'ROW_NUMBER() assigns unique sequential integers; RANK() gives ties the same rank and skips subsequent numbers; DENSE_RANK() gives ties the same rank without gaps.',
      },
      {
        id: 'sql-4',
        topic: 'Transactions',
        front: 'What do the four letters in ACID stand for?',
        back: 'Atomicity (all-or-nothing), Consistency (valid state transitions), Isolation (concurrent transactions don’t interfere), Durability (committed data persists).',
      },
    ],
  },
]

export const subjectNotes = {
  'Physics (Class 12)': [
    {
      chapter: '1. Electric Charges, Fields & Gauss’s Law',
      summary: 'Electrostatics studies stationary electric charges, the forces between them, and the electric fields they create in space.',
      points: [
        'Quantization & Conservation of Charge: Electric charge is always an integral multiple of the elementary charge (q = ±ne, where e = 1.6 × 10⁻¹⁹ C) and the total charge of an isolated system remains constant.',
        'Coulomb’s Law: The electrostatic force between two point charges q₁ and q₂ separated by distance r in vacuum is F = (1 / 4πε₀) · (q₁q₂ / r²), where 1 / 4πε₀ ≈ 9 × 10⁹ N·m²/C². In a medium of dielectric constant K, the force decreases by a factor of K.',
        'Electric Field & Dipole: Electric field intensity E = F / q₀ (unit: N/C or V/m). For an electric dipole of moment p = q · 2a, the axial field is E_axial = 2kp / r³ and the equatorial field is E_eq = kp / r³ (for r ≫ a), pointing opposite to p.',
        'Gauss’s Law: The net electric flux Φ through any closed Gaussian surface is equal to 1/ε₀ times the total charge enclosed inside it: Φ = ∮ E · dA = q_enclosed / ε₀.',
        'Key Applications of Gauss’s Law: Infinite straight uniformly charged wire → E = λ / (2πε₀r); Infinite plane sheet of charge → E = σ / (2ε₀) (independent of distance); Uniformly charged spherical shell → E = 0 inside, and E = kQ / r² outside.',
      ],
      examTip: 'Always check whether the Gaussian surface encloses the charge; charges outside the surface contribute zero net flux even though they affect E at individual points.',
    },
    {
      chapter: '2. Electrostatic Potential & Capacitance',
      summary: 'Electric potential is a scalar quantity measuring work done per unit positive test charge, making circuit and field energy calculations much simpler.',
      points: [
        'Potential & Potential Difference: V = W / q₀ (unit: Volt = J/C). Due to a point charge q at distance r, V = kq / r. Because potential is scalar, total potential from multiple charges is simply the algebraic sum.',
        'Relation Between E and V: Electric field points in the direction of steepest decrease of potential: E = -dV / dr. Equipotential surfaces are always perpendicular to electric field lines, and zero work is done moving a charge along an equipotential surface.',
        'Electrostatic Potential Energy: For a system of two charges, U = kq₁q₂ / r. For a dipole in a uniform electric field, U = -pE cosθ = -p · E (minimum energy at θ = 0° stable equilibrium; maximum at θ = 180° unstable equilibrium).',
        'Parallel Plate Capacitor: Capacitance C = Q / V = ε₀A / d in air. When a dielectric slab of constant K and thickness t is inserted, C = ε₀A / (d - t + t/K). When completely filled, C = Kε₀A / d.',
        'Combinations & Energy Stored: In series, 1/C_eq = 1/C₁ + 1/C₂ (same charge Q on each). In parallel, C_eq = C₁ + C₂ (same voltage V across each). Energy stored U = ½CV² = ½QV = Q² / (2C), and energy density u = ½ε₀E².',
      ],
      examTip: 'In dielectric insertion problems, check if the battery stays connected (V remains constant, Q increases) or is disconnected (Q remains constant, V decreases).',
    },
    {
      chapter: '3. Current Electricity & Kirchhoff’s Laws',
      summary: 'Covers steady electric currents in conductors, drift of electrons, temperature dependence of resistance, and multi-loop circuit analysis.',
      points: [
        'Drift Velocity & Current: Free electrons drift opposite to the applied electric field with average drift speed v_d = (eE / m)τ, where τ is relaxation time. Current I = n · e · A · v_d, and current density J = I / A = σE.',
        'Ohm’s Law & Resistivity: V = IR, where R = ρL / A. Resistivity ρ = m / (ne²τ) depends only on the material and temperature, not on dimensions. For metals, resistivity increases with temperature: ρ_T = ρ₀[1 + α(T - T₀)].',
        'EMF, Terminal Voltage & Internal Resistance: A cell of EMF E and internal resistance r delivers terminal potential V = E - Ir during discharging and V = E + Ir during charging. Maximum power is transferred to load R when R = r.',
        'Kirchhoff’s Rules: (1) Junction Rule: ΣI_in = ΣI_out at any node (conservation of electric charge). (2) Loop Rule: Algebraic sum of potential changes around any closed loop is zero, ΣΔV = 0 (conservation of energy).',
        'Wheatstone Bridge & Meter Bridge: A Wheatstone bridge is balanced (zero galvanometer current) when P / Q = R / S. This principle is used in the Meter Bridge to measure unknown resistance accurately.',
      ],
      examTip: 'When a wire is stretched to n times its original length, its volume stays constant, so cross-sectional area becomes A/n and new resistance becomes n²R.',
    },
    {
      chapter: '4. Moving Charges, Magnetism & Matter',
      summary: 'Moving charges produce magnetic fields and experience magnetic forces perpendicular to both their velocity and the magnetic field.',
      points: [
        'Biot-Savart Law: The magnetic field due to a current element I dl at distance r is dB = (μ₀ / 4π) · (I dl sinθ / r²). For a circular loop of radius R at its center, B = μ₀I / (2R).',
        'Ampere’s Circuital Law: ∮ B · dl = μ₀I_enclosed. Inside a long solenoid with n turns per unit length, the magnetic field is uniform: B = μ₀nI.',
        'Lorentz Force & Circular Motion: Total force F = q(E + v × B). In a uniform magnetic field (v ⊥ B), the charge moves in a circle of radius r = mv / (qB) with time period T = 2πm / (qB), independent of speed.',
        'Force Between Parallel Currents: Two parallel conductors carrying currents I₁ and I₂ separated by distance d experience force per unit length F/L = μ₀I₁I₂ / (2πd). Like currents attract; opposite currents repel.',
        'Moving Coil Galvanometer Conversion: To convert a galvanometer (resistance G, full-scale current I_g) into an ammeter, connect a small shunt S = I_gG / (I - I_g) in parallel. To convert into a voltmeter, connect a high resistance R = (V / I_g) - G in series.',
      ],
      examTip: 'Remember that a pure magnetic field never changes the kinetic energy or speed of a charged particle—it only changes the direction of velocity.',
    },
    {
      chapter: '5. Electromagnetic Induction & Alternating Current',
      summary: 'Changing magnetic flux induces electromotive force (EMF), forming the basis of transformers, generators, and AC resonance circuits.',
      points: [
        'Faraday’s & Lenz’s Laws: Induced EMF ε = -N (dΦ_B / dt), where magnetic flux Φ_B = B · A = BA cosθ. The negative sign (Lenz’s Law) shows that induced current opposes the flux change that created it, obeying conservation of energy.',
        'Motional EMF & Self/Mutual Inductance: A conductor of length l moving at speed v perpendicular to B develops ε = Blv. Self-induced EMF ε = -L(dI / dt) with energy stored in inductor U = ½LI².',
        'AC Peak vs. RMS Values: For sinusoidal AC I = I₀ sin(ωt), root-mean-square values are I_rms = I₀ / √2 ≈ 0.707 I₀ and V_rms = V₀ / √2. Average power over a full cycle is P_avg = V_rms · I_rms · cosφ, where cosφ = R / Z is the power factor.',
        'Series LCR Circuit & Resonance: Reactances are X_L = ωL and X_C = 1/(ωC), and impedance is Z = √[R² + (X_L - X_C)²]. At resonance, X_L = X_C, Z = R (minimum), current is maximum, and resonant frequency is f₀ = 1 / (2π√(LC)).',
        'Transformers: Works on mutual induction for AC only. V_s / V_p = N_s / N_p = I_p / I_s (for an ideal transformer). Step-up transformers increase voltage (N_s > N_p) and decrease current to minimize I²R transmission losses.',
      ],
      examTip: 'In a purely inductive or purely capacitive AC circuit, the phase difference between V and I is 90°, so cosφ = 0 and average power consumed is zero (wattless current).',
    },
    {
      chapter: '6. Ray Optics & Wave Optics',
      summary: 'Ray optics explains reflection, refraction, and optical instruments, while wave optics explains interference, diffraction, and polarization.',
      points: [
        'Refraction & Total Internal Reflection (TIR): Snell’s Law: n₁ sin i = n₂ sin r. TIR occurs when light travels from a denser to a rarer medium at an angle of incidence greater than the critical angle (sin i_c = n_rarer / n_denser).',
        'Lens Maker’s & Thin Lens Formula: 1/f = (n₂/n₁ - 1)(1/R₁ - 1/R₂), and thin lens equation 1/f = 1/v - 1/u. Power of a lens P = 1 / f(in meters), measured in Dioptre (D).',
        'Prism Formula: At minimum deviation δ_m, i = e and r₁ = r₂ = A/2, giving refractive index n = sin[(A + δ_m)/2] / sin(A/2).',
        'Young’s Double Slit Experiment (YDSE): Coherent sources produce interference fringes of equal width β = λD / d. Constructive interference occurs at path difference Δx = nλ; destructive interference at Δx = (n + ½)λ.',
        'Single-Slit Diffraction: Central maximum has angular width 2λ / a (twice that of secondary maxima), where a is slit width. First minimum occurs at a sinθ = λ.',
      ],
      examTip: 'In YDSE, if the entire apparatus is immersed in a liquid of refractive index n, wavelength becomes λ/n, so fringe width β also decreases to β/n.',
    },
    {
      chapter: '7. Dual Nature of Radiation, Atoms & Nuclei',
      summary: 'Introduces wave-particle duality of light and matter, Bohr’s atomic model, and nuclear binding energy and radioactivity.',
      points: [
        'Photoelectric Effect: Light consists of photons of energy E = hν = hc / λ. Einstein’s equation: K_max = eV₀ = hν - φ₀, where φ₀ = hν₀ is the metal’s work function and V₀ is stopping potential. Intensity controls photocurrent; frequency controls K_max.',
        'de Broglie Matter Waves: Every moving particle has wavelength λ = h / p = h / (mv). For an electron accelerated through V volts, λ ≈ 12.27 / √V Å.',
        'Bohr’s Model of Hydrogen Atom: Angular momentum is quantized (L = mvr = nh / 2π). Radius r_n ∝ n² (r₁ = 0.529 Å) and energy E_n = -13.6 / n² eV.',
        'Nuclear Binding Energy & Fission/Fusion: Mass defect Δm = [Z m_p + (A - Z) m_n] - M_nucleus, and binding energy BE = Δm · 931.5 MeV. Both heavy-nucleus fission and light-nucleus fusion release energy by increasing binding energy per nucleon.',
        'Radioactive Decay Law: N(t) = N₀ e^(-λt). Activity A = λN (SI unit: Becquerel). Half-life T₁/₂ = 0.693 / λ, and mean life τ = 1 / λ.',
      ],
      examTip: 'After n half-lives, the remaining undecayed fraction of nuclei is (1/2)ⁿ, and the decayed fraction is 1 - (1/2)ⁿ.',
    },
    {
      chapter: '8. Semiconductor Electronics',
      summary: 'Explains energy bands in solids, intrinsic and extrinsic semiconductors, p-n junction diodes, and rectifier circuits.',
      points: [
        'Intrinsic vs. Extrinsic Semiconductors: Pure Si/Ge are intrinsic (n_e = n_h). Doping with pentavalent impurities (P, As) creates n-type (majority: electrons); doping with trivalent impurities (B, Al) creates p-type (majority: holes). Mass action law: n_e · n_h = n_i².',
        'p-n Junction Formation: Diffusion of majority carriers creates a depletion region of immobile ions and a built-in barrier potential (~0.7 V for Si, ~0.3 V for Ge).',
        'Forward vs. Reverse Bias: In forward bias (p to +, n to -), the depletion layer narrows and current flows easily after knee voltage. In reverse bias (p to -, n to +), the depletion layer widens and only tiny minority drift current flows until breakdown.',
        'Rectifiers (AC to DC): Half-wave rectifier uses 1 diode (output frequency = f_in). Full-wave / bridge rectifier uses 2 or 4 diodes and conducts on both half-cycles (output frequency = 2 f_in).',
        'Special Purpose Diodes: Zener diode operates in reverse breakdown as a voltage regulator; Photodiode operates in reverse bias to detect light; LED emits light in forward bias.',
      ],
      examTip: 'An ideal p-n junction diode acts as a closed switch (zero resistance) in forward bias and an open switch (infinite resistance) in reverse bias.',
    },
  ],
}
