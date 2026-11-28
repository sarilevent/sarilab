import { site } from "./site";

export const people = [
  {
    name: "Levent Sari, Ph.D.",
    role: site.title,
 /*   division: site.researchDivision,
    office: site.office,
    email: site.email, */
    education: site.education,
  /*  image: site.profilePhoto, */
    image: "/images/levent-sari.jpg",
   bio:
  "I received my Ph.D. in Computational Quantum Chemistry from the University of Georgia, " +
  "where I worked with Henry F. Schaefer, and subsequently completed my postdoctoral training " +
  "at the University of Michigan with Ioan Andricioaei, working on DNA topology & topoisomerases. Before joining UH, " +
  "I spent approximately nine years as a Senior Research Scientist in the Department of Bioinformatics " +
  "at UT Southwestern Medical Center. At UTSW, my research centered on " +
   "protein aggregation and amyloid formation in neurodegenerative diseases. " +
   "I worked primarily with Milo Lin and collaborated with Lukasz Joachimiak " + 
   "and Marc Diamond at the Center for Alzheimer’s and Neurodegenerative Diseases, as well as with Jose Rizo-Rey " +
   "in the Department of Biophysics. I continue to collaborate with several of these colleagues on some of the ongoing research projects.",
   interests: "I like tea, drinking tea, and having tea! Other than this, watching Messi and camping with my family and friends seem to make sense..:)) ",
    links: [
      { label: "UH Faculty Profile", href: site.facultyProfile },
      { label: "Google Scholar", href: site.googleScholar },
    ],
  },

     {
    name: "Ali Turkan, Ph.D.",
    role: "Research Associate",
    image: "/images/ali_turkan.png",
    bio: 
      "I hold a Ph.D. in Biochemistry from Kansas State University, where I conducted my doctoral research under the " +
      "supervision of Dr. T. E. Roche, and a B.Sc. in Chemistry from Middle East Technical University (METU), " +
      "Ankara, Türkiye. I have over 20 years of academic and industrial research experience, with expertise in " +
      "protein and enzyme chemistry, recombinant protein technology, enzyme kinetics, and molecular and cellular " +
      "biology. My research background encompasses recombinant protein expression, purification, and biochemical " +
      "characterization, as well as the development of biochemical and cell-based assays for fundamental and " +
      "translational research. Throughout my career, I have been actively involved in multidisciplinary research, " +
      "biotechnology product development, and graduate student mentoring. My current research focuses on " +
      "understanding the molecular mechanisms of tau protein aggregation and identifying potential therapeutic " +
      "strategies for Alzheimer’s disease and related tauopathies. Outside the laboratory, I enjoy traveling, " +
      "reading, and spending time with my family.",
     },

   {
    name: "Ilayda Engin",
    role: "Ph.D. Student",
    image: "/images/ilayda.jpeg",
    bio: "I am a Ph.D. student in the Biology and Biochemistry program at the University of Houston. I received my B.S. in Biology from Hacettepe University and my M.Sc. in Biotechnology at Ankara University. My master’s research focused on targeting glutamine metabolism by developing monoclonal and chimeric antibodies against the glutamine transporter ASCT2 and investigating their effects on tumor cell growth. I am now expanding my research into computational protein science in the Sari Lab, exploring protein structure and dynamics in the context of neurodegenerative diseases. Outside the lab, you’ll probably find me somewhere online as TheProteinBender or writing stories and building fictional worlds, because apparently the world we live in isn’t enough..",
  },

     {
    name: "Sara Laroussi",
    role: "Undergraduate Student",
    image: "/images/Sara.png",
    bio: "I am an undergraduate biochemistry student at the University of Houston. I am interested in developing my computational and experimental research skills and learning more about how biochemical research can contribute to our understanding of human health and disease. Outside of academics, I enjoy playing video games, baking, and trying new foods!",
  },

      {
    name: "Ali Alrubaee",
    role: "Undergraduate Student",
    image: "/images/Ali-Alrubea.png",
    bio: "I am an undergraduate Biology student at the University of Houston, pursuing a B.S. in Biology with a minor in Psychology. I am interested in developing my research skills and gaining a deeper understanding of the biological mechanisms underlying human health and disease. My academic interests include molecular biology, biochemistry, and biomedical research, with the long-term goal of pursuing a career in medicine. Outside of academics, I enjoy watching shows, playing video games, spending time with friends and family, and exploring new interests.",
  },
  
     {
    name: "Alia Maknojiya",
    role: "Undergraduate Student",
    image: "/images/Alia-Maknojia.jpeg",
    bio: "I am a B.S. Biology undergraduate at the University of Houston, curious about molecular mechanisms, biological processes, and disease. I am particularly intrigued by how protein behavior and aggregation contribute to neurodegenerative disorders by altering cellular function. I am eager to expand my scientific knowledge, particularly by exploring how molecular research can deepen our understanding of complex diseases. Beyond academics, I love baking, dancing, and laughing!",
  },
 /* 
  {
    name: "Postdoctoral Researcher",
    role: "Open position",
    bio: "An immediate postdoctoral research position is available. We are seeking a motivated postdoctoral researcher who will play a key role in developing and leading the wet-lab component of our research program while working closely with a team of computational scientists.",
  },
 */ 
  {
    name: "Graduate Undergraduate Students",
    role: "Future lab members",
    bio: "Prospective students interested in computational biophysics, structural biology, machine learning, protein aggregation, or experimental biophysics are encouraged to contact us.",
  },
];
