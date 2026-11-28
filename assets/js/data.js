/*
  Site content for Prof. Mohamed Osman Ali Hegazi.
  Edit this file to update the website — every page reads from it.

  Publication fields:
    type:    "journal" | "conference" | "book" | "workshop"
    year:    number
    authors: string (leave "" when the CV gives no author list)
    title, venue, details: strings
    doi:     DOI without the https://doi.org/ prefix (optional)
    url:     any other link (optional)
    themes:  keys from SITE.themes below (optional)

  Lecture materials: add entries to a course's "materials" list, e.g.
    { label: "Part 2: Techniques and strategies", url: "lectures/com700/part2.pdf", kind: "Slides, PDF" }
*/

window.SITE = {
  person: {
    name: "Mohamed Osman Ali Hegazi",
    nameAr: "محمد عثمان علي حجازي",
    title: "Professor of Computer Science (Data Science)",
    department: "Department of Computer Science, College of Computer Engineering & Sciences",
    university: "Prince Sattam bin Abdulaziz University",
    universityShort: "PSAU",
    address: "Al-Kharj 11942, Saudi Arabia",
    email: "m.hegazi@psau.edu.sa",
    emailAlt: "mhigazi@hotmail.com",
    phoneOffice: "+966 11 588 8379",
    office: "Office B304, College of Computer Engineering & Sciences",
    /* Portrait: put a photo at assets/img/portrait.jpg and set this to "assets/img/portrait.jpg". */
    photo: "assets/img/portrait.jpg",
    /* Research profiles. Citations and h-index as reported by each database (update metricsDate when you change them). */
    metricsDate: "November 2026",
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=-0_5VzcAAAAJ&hl=en", id: "-0_5VzcAAAAJ" },
      { label: "Web of Science", url: "https://www.webofscience.com/wos/author/record/H-5931-2013", id: "ResearcherID H-5931-2013", citations: 207, h: 8 },
      { label: "Scopus", url: "https://www.scopus.com/authid/detail.uri?authorId=57190255769", id: "Author ID 57190255769", citations: 182, h: 4 },
      { label: "ORCID", url: "https://orcid.org/0000-0002-4450-2585", id: "0000-0002-4450-2585" },
      { label: "SciProfiles", url: "https://sciprofiles.com/profile/149078", id: "149078" },
      { label: "PSAU research portal", url: "https://psau.sa.elsevierpure.com/en/persons/mohamed-osman-ali-hegazi-2", id: "Elsevier Pure" },
      { label: "PSAU faculty page", url: "https://faculty.psau.edu.sa/m.hegazi", id: "University directory" }
    ]
  },

  /* Research themes. "shape" is the fuzzy membership of each theme over time:
     pairs of [year, degree 0–1]. Edit the points to redraw the home-page chart. */
  themes: [
    { key: "net",    label: "Networks, WSN & IoT",
      text: "Where the career began: an M.Sc. in computer networks and data communication, years of teaching networking, and now energy-efficient clustering protocols for IoT sensor networks.",
      shape: [[1990,0],[1992,1],[1999,1],[2004,0],[2010,0],[2012,0.4],[2013,0],[2022,0],[2025,1],[2027,1]] },
    { key: "db",     label: "Distributed databases & data integration",
      text: "Integration of heterogeneous and distributed database systems — the subject of the Ph.D. — including fragmentation, eager and lazy replication, integration design models and the move to big data.",
      shape: [[1997,0],[2001,1],[2015,1],[2019,0]] },
    { key: "elearn", label: "E-learning & e-services",
      text: "Mobile and e-learning readiness in Sudanese and Arab universities, an Arabic mobile-learning engine, assessment of electronic government services and intelligent e-applications.",
      shape: [[2005,0],[2009,1],[2015,1],[2017,0]] },
    { key: "arabic", label: "Arabic text & Quran mining",
      text: "Text mining of the Holy Quran, a fine-grained Quran dataset, Arabic root generation and lexicon development, topic modelling and preprocessing of Arabic social-media text.",
      shape: [[2012,0],[2014,1],[2018,1],[2022,0]] },
    { key: "edm",    label: "Educational data mining",
      text: "Mining university data to support decisions in higher education: integrating data mining with Saudi university systems, and predicting student and cohort performance.",
      shape: [[2013,0],[2015,1],[2017,0.6],[2021,0.6],[2023,1],[2027,1]] },
    { key: "fuzzy",  label: "Fuzzy & probabilistic decision models",
      text: "Fuzzy rule-based systems and Monte Carlo models for reasoning under uncertainty — from business-rule impact analysis to coronary artery disease classification and academic forecasting.",
      shape: [[2013,0],[2015,0.6],[2020,0.6],[2023,1],[2027,1]] },
    { key: "algo",   label: "Algorithms, simulation & optimisation",
      text: "Simulation and optimisation of production costing, and comparative surveys of knapsack, string-matching and hashing algorithms.",
      shape: [[2011,0],[2013,0.6],[2015,0.3],[2022,0.3],[2024,1],[2027,1]] }
  ],

  interests: [
    "Data science, data mining and knowledge discovery",
    "Database and distributed database systems",
    "Systems integration and distributed systems",
    "Fuzzy logic and decision systems",
    "Modelling and simulation",
    "Arabic text mining",
    "Data communication",
    "E-applications and e-learning",
    "Enterprise management and application development"
  ],

  publications: [
    /* ---------- Journal articles ---------- */
    { type: "journal", year: 2026, authors: "Hegazi, M. O., Chebil, K., Almaslukh, B., Samara, G., & Alqahtani, S. A.",
      title: "A comprehensive review of fuzzy rule-based systems: Foundations, evolution, and future directions",
      venue: "Computer Science Review", details: "62, 100986", doi: "10.1016/j.cosrev.2026.100986", themes: ["fuzzy"] },
    { type: "journal", year: 2026, authors: "Hegazi, M. O.",
      title: "A fuzzy rule-based decision framework with conflict index analysis for coronary artery disease classification",
      venue: "Mathematics", details: "14, 3500", doi: "10.3390/math14193500", themes: ["fuzzy"] },
    { type: "journal", year: 2026, authors: "Hegazi, M. O.",
      title: "A Monte Carlo–based probabilistic framework for forecasting cohort-level academic performance distributions",
      venue: "Engineering, Technology & Applied Science Research (ETASR)", details: "", themes: ["edm", "fuzzy"] },
    { type: "journal", year: 2026, authors: "Hegazi, M. O., Chebil, K., & Alqahtani, S. A.",
      title: "A Monte Carlo-based model for predicting student performance",
      venue: "", details: "", themes: ["edm", "fuzzy"] },
    { type: "journal", year: 2025, authors: "Aldossari, S. M., Sabr, A. A., Almutairi, A. H., & Hegazi, M. O.",
      title: "Comprehensive survey of hashing algorithms and their applications",
      venue: "International Journal of Computer Science and Network Security (IJCSNS)", details: "25(11), 10", themes: ["algo"] },
    { type: "journal", year: 2024, authors: "Hegazi, M. O.",
      title: "A novel approach for simulating and optimizing the production costing system",
      venue: "Heliyon", details: "10(24)", themes: ["algo"] },
    { type: "journal", year: 2023, authors: "Hegazi, M. O., Almaslukh, B., & Siddig, K.",
      title: "A fuzzy model for reasoning and predicting student's academic performance",
      venue: "Applied Sciences", details: "13(8), 5140", doi: "10.3390/app13085140", themes: ["edm", "fuzzy"] },
    { type: "journal", year: 2021, authors: "Hegazi, M. O., et al.",
      title: "Preprocessing Arabic text on social media",
      venue: "Heliyon", details: "7(2)", themes: ["arabic"] },
    { type: "journal", year: 2018, authors: "Hegazi, M. O., Saini, D. K., & Zia, K.",
      title: "Moving from heterogeneous data sources to big data: Interoperability and integration issues",
      venue: "International Journal of Advanced Computer Science and Applications (IJACSA)", details: "9(10), 207–212", themes: ["db"] },
    { type: "journal", year: 2018, authors: "Alhawarat, M., & Hegazi, M.",
      title: "Revisiting K-means and topic modeling, a comparison study to cluster Arabic documents",
      venue: "IEEE Access", details: "6, 42740–42749", doi: "10.1109/ACCESS.2018.2852648", themes: ["arabic"] },
    { type: "journal", year: 2016, authors: "Hegazi, M. O., Alhawarat, M., & Hilal, A.",
      title: "An approach for integrating data mining with Saudi universities database systems: Case study",
      venue: "International Journal of Advanced Computer Science and Applications (IJACSA)", details: "7(6), 213–218", themes: ["edm", "db"] },
    { type: "journal", year: 2016, authors: "Hegazi, M. O.",
      title: "An approach for Arabic root generating and lexicon development",
      venue: "International Journal of Computer Science and Network Security (IJCSNS)", details: "16(1)", themes: ["arabic"] },
    { type: "journal", year: 2016, authors: "Hegazi, M. O., & Abugroon, M. A.",
      title: "The state of the art on educational data mining in higher education",
      venue: "International Journal of Computer Trends and Technology (IJCTT)", details: "31(1), 46–56", themes: ["edm"] },
    { type: "journal", year: 2015, authors: "Hegazi, M. O., Hilal, A., & Alhawarat, M.",
      title: "Fine-grained Quran dataset",
      venue: "International Journal of Advanced Computer Science and Applications (IJACSA)", details: "6(12)", doi: "10.14569/IJACSA.2015.061241", themes: ["arabic"] },
    { type: "journal", year: 2015, authors: "Hegazi, M. O.",
      title: "Measuring and predicting the impacts of business rules using fuzzy logic",
      venue: "International Journal of Computer Science and Information Security (IJCSIS)", details: "13(12), 59–64", themes: ["fuzzy"] },
    { type: "journal", year: 2015, authors: "Alhawarat, M., Hegazi, M., & Hilal, A.",
      title: "Processing the text of the Holy Quran: A text mining study",
      venue: "International Journal of Advanced Computer Science and Applications (IJACSA)", details: "6(2), 262–267", themes: ["arabic"] },
    { type: "journal", year: 2015, authors: "Hegazi, M. O. A.",
      title: "An approach for designing and implementing eager and lazy data replication",
      venue: "International Journal of Computer Applications", details: "110(6), 30–33", themes: ["db"] },
    { type: "journal", year: 2014, authors: "Abdall, H. M. E., & Hegazi, M. O. A.",
      title: "Mobile learning aspects and readiness",
      venue: "International Journal of Computer Applications", details: "103(11), 22–28", themes: ["elearn"] },
    { type: "journal", year: 2014, authors: "Hegazi, M. O. A.",
      title: "A conceptual foundation and integration database designing model",
      venue: "Journal of Computer Science", details: "10(3), 376–381", doi: "10.3844/jcssp.2014.376.381", themes: ["db"] },
    { type: "journal", year: 2013, authors: "Sayed, M. H., Fattooh, S., Hegazi, M. O., & Alfaki, A.",
      title: "The use of intelligent systems for detecting counterfeit paper money",
      venue: "International Journal for Communications of the Arab Computer Society", details: "5(2), 114–131", themes: ["elearn"] },
    { type: "journal", year: 2013, authors: "Hegazi, M. O. A.",
      title: "The opportunities and challenges for achieving e-learning in higher education institutions in Sudan",
      venue: "Arabic International Journal of Information Technology (AIJI), Naif Arab University for Security Sciences", details: "2(3), 37–44", themes: ["elearn"] },
    { type: "journal", year: 2013, authors: "Hegazi, M. O. A.",
      title: "A simulation and optimization model for optimizing the cost and utilizing the used of the row materials",
      venue: "The Scientific Journal, Alzaiem Alazhari University", details: "Issue 14", themes: ["algo"] },
    { type: "journal", year: 2009, authors: "Hegazi, M. O. A., & Osman, I.",
      title: "A new approach for implementing the fragmentation and the replication on heterogeneous and distributed database systems",
      venue: "Computer Research Journal (CRJ), Federation of Arab Scientific Research Councils", details: "1(1), 20–30", themes: ["db"] },
    { type: "journal", year: 2002, authors: "Hegazi, M. O.",
      title: "The opportunities and the challenges of information technology in the Arab world",
      venue: "Hail Teachers' College Magazine", details: "", themes: ["elearn"] },

    /* ---------- Conference proceedings ---------- */
    { type: "conference", year: 2026, authors: "",
      title: "A novel hybrid clustering protocol (VI-LEACH) for energy-efficient and reliable IoT sensor networks",
      venue: "IEEE Intelligent Information Systems and Computing Conference (IISCC 2026)", details: "", themes: ["net"] },
    { type: "conference", year: 2026, authors: "",
      title: "Adaptive circular mobile sink and PSO-based clustering for energy hole mitigation in WSN-IoT deployments",
      venue: "IEEE Intelligent Information Systems and Computing Conference (IISCC 2026)", details: "", themes: ["net", "algo"] },
    { type: "conference", year: 2026, authors: "",
      title: "A comprehensive survey of knapsack problem variants: Algorithms, complexity analysis, and comparative evaluation",
      venue: "IEEE International Conference on Artificial Intelligence, Computer, Data Sciences and Applications (ACDSA 2026)", details: "Boracay Island, Philippines, February 2026", themes: ["algo"] },
    { type: "conference", year: 2025, authors: "",
      title: "A contemporary survey and comparative evaluation of string matching algorithms",
      venue: "IEEE Asian Conference on Communication and Networks (ASIANComNet 2025)", details: "Zarqa, Jordan, December 2025", themes: ["algo"] },
    { type: "conference", year: 2015, authors: "",
      title: "The challenges and the opportunities of teaching the introductory computer programming course: Case study",
      venue: "Fifth International Conference on e-Learning (ECONF 2015), IEEE", details: "", themes: ["elearn"] },
    { type: "conference", year: 2015, authors: "",
      title: "Assessment for Sudanese electronic services",
      venue: "Fifth International Conference on e-Learning (ECONF 2015), IEEE", details: "", themes: ["elearn"] },
    { type: "conference", year: 2014, authors: "",
      title: "The role of microfinance institutions in supporting women microenterprises in urban Sudan",
      venue: "17th Annual Conference on Global Economic Analysis (GTAP)", details: "June 18–20, 2014", themes: [] },
    { type: "conference", year: 2014, authors: "",
      title: "The role of micro enterprises empowering women in urban Sudan",
      venue: "EcoMod2014", details: "Indonesia, July 2014", themes: [] },
    { type: "conference", year: 2014, authors: "",
      title: "The contribution of women microenterprises to poverty alleviation in urban Sudan",
      venue: "EcoMod2014", details: "Indonesia, 2014", themes: [] },
    { type: "conference", year: 2013, authors: "",
      title: "A model for developing Arab applications in mobile education by providing new Arabic mobile learning engine (AMLE)",
      venue: "Fourth International Conference on e-Learning (ECONF 2013), IEEE", details: "pp. 296–301, 7–9 May 2013", doi: "10.1109/ECONF.2013.18", themes: ["elearn"] },
    { type: "conference", year: 2012, authors: "",
      title: "The use of cyber forensic sciences in developing countries — Sudan as case study",
      venue: "Fifth Conference on Computer Communications, Network and Forensics (CCNF 2012)", details: "Science University, Malaysia, 10 July 2012", themes: ["net"] },
    { type: "conference", year: 2012, authors: "",
      title: "The present and future of m-learning in Sudanese universities",
      venue: "INTED2012 Proceedings", details: "p. 3528", themes: ["elearn"] },
    { type: "conference", year: 2011, authors: "",
      title: "Work in progress towards a new computer application for banknote counterfeit detection",
      venue: "Second International Conference on E-Applications in Developing Countries (ICEA 2011)", details: "", themes: ["elearn"] },
    { type: "conference", year: 2011, authors: "",
      title: "Mobile phone: Future technological in portable learning",
      venue: "Second International Conference on E-Applications in Developing Countries (ICEA 2011)", details: "", themes: ["elearn"] },
    { type: "conference", year: 2002, authors: "",
      title: "A methodology for implementing the distributed database system in LAN",
      venue: "Electronic School Conference", details: "Hail, Saudi Arabia, 28–29 December 2002", themes: ["db", "net"] },
    { type: "conference", year: 1994, authors: "",
      title: "The statistical data analysis of the investment in Sudan",
      venue: "National Information Network Conference", details: "Khartoum, Sudan, 4–7 April 1994", themes: [] },

    /* ---------- Books and textbooks ---------- */
    { type: "book", year: 2012, authors: "Hegazi, M. O. A.",
      title: "Distributed database systems integration: Models and approaches",
      venue: "LAP LAMBERT Academic Publishing", details: "", themes: ["db"] },
    { type: "book", year: 2008, authors: "Hegazi, M. O. A.",
      title: "Advanced database systems",
      venue: "Sudan Open University, Khartoum", details: "Textbook", themes: ["db"] },
    { type: "book", year: 2007, authors: "Hegazi, M. O. A.",
      title: "Concepts and applications of artificial intelligence",
      venue: "Sudan Open University, Khartoum", details: "Textbook", themes: [] },
    { type: "book", year: 2006, authors: "Hegazi, M. O. A.",
      title: "An introduction to artificial intelligence",
      venue: "Dar Alandalus, Hail, Saudi Arabia", details: "Textbook", themes: [] },

    /* ---------- Workshop papers ---------- */
    { type: "workshop", year: 2013, authors: "",
      title: "E-learning concepts and opportunities",
      venue: "Second Workshop on e-Learning, Ministry of Higher Education, Sudan", details: "9–11 April 2013", themes: ["elearn"] },
    { type: "workshop", year: 2011, authors: "",
      title: "Time management in student assessment",
      venue: "Student Assessment Workshop, Faculty of Computer Science & IT, University of Science & Technology, Sudan", details: "22 January 2011", themes: ["elearn"] },
    { type: "workshop", year: 2010, authors: "",
      title: "E-learning in Sudan higher educational institutes: The opportunities and the challenges",
      venue: "E-learning Workshop, Alzaiem Alazhari University, Sudan", details: "8–10 June 2010", themes: ["elearn"] }
  ],

  fundedProjects: [
    { title: "Next-generation data-driven economic systems: from machine learning to metaverse-enabled intelligence", number: "2026/01/45452", from: "January 2026", to: "Ongoing" },
    { title: "Applied algorithms for intelligent data analysis", number: "2025/01/34383", from: "January 2023", to: "Ongoing" },
    { title: "A novel approach in big data analysis", number: "2025/01/32778", from: "May 2025", to: "August 2026" },
    { title: "Novel algorithms and approaches for developing automated systems, with various case studies", number: "2023/01/27019", from: "January 2023", to: "December 2024" },
    { title: "Extracting information from social-media Arabic text", number: "2017/01/7773", from: "June 2017", to: "June 2019" },
    { title: "Topic extraction and analysis: Arabic text", number: "2015/01/3855", from: "June 2015", to: "June 2018" },
    { title: "Educational data mining: PSAU as a case study", number: "2015/01/3913", from: "June 2015", to: "June 2016" },
    { title: "Exploring the Holy Quran", number: "109/T/33", from: "June 2014", to: "June 2015" }
  ],

  phdSupervision: [
    { student: "Waleed Alsulaiteen", role: "Main supervisor", title: "Quantifying the security value of digital twins for adaptive deep learning based cyber defense in Industry 5.0 UAV systems", institution: "Prince Sattam bin Abdulaziz University, Saudi Arabia", year: "In progress" },
    { student: "Mazahir Abugroun", role: "Main supervisor", title: "An educational data mining methodology for supporting the decision in Sudanese higher education institutes", institution: "Neelain University, Sudan", year: "2018" },
    { student: "Salah Hassan Malik", role: "Main supervisor", title: "A conceptual model for the implementation of total quality management in the Sudanese electronic solution", institution: "Alzaiem Alazhari University, Sudan", year: "2017" },
    { student: "Yousif Abdel-Malik", role: "Main supervisor", title: "A new model for protecting web applications against SQL injection attacks", institution: "Alzaiem Alazhari University, Sudan", year: "2017" },
    { student: "Anwer Mustafa Hilal", role: "Main supervisor", title: "Exploring Quran: A semantic data mining model for exploring the Holy Quran", institution: "Omdurman Islamic University, Sudan", year: "2016" },
    { student: "Mohamed Hassan", role: "Co-supervisor", title: "A cyber forensic model", institution: "Alzaiem Alazhari University, Sudan", year: "2012" }
  ],

  /* Courses taught this semester, with lecture materials (files live in lectures/<course>/). */
  lectures: [
    { code: "COM 700", title: "Advanced Algorithm Design and Analysis",
      level: "Ph.D. in Computing, required course, 3 credit hours", term: "Semester 1, 1448 AH",
      summary: "Advanced methods for designing and analysing algorithms: asymptotic analysis of time and space complexity, comparison of design strategies through published case studies, and advanced topics such as NP-completeness, randomized algorithms and parameterized (fixed-parameter) algorithms.",
      topics: [
        "Design and analysis concepts; asymptotic analysis (weeks 1–3)",
        "Design techniques and strategies: brute force, divide and conquer, transform and conquer, space–time trade-offs, dynamic programming, greedy (weeks 4–7)",
        "Problem solving through published case studies (weeks 8–9)",
        "Randomized and parameterized algorithms (weeks 10–12)",
        "Student seminars on advanced topics (weeks 13–14)"
      ],
      materials: [
        { label: "Course syllabus", url: "lectures/com700/COM700-syllabus-1448.pdf", kind: "PDF, 2 pages" },
        { label: "Part 1: Background and asymptotic analysis", url: "lectures/com700/part1-background.pdf", kind: "Slides, PDF, 55 pages" },
        { label: "Part 3: Case studies — assignment brief", url: "lectures/com700/part3-case-studies.pdf", kind: "PDF, 5 pages" },
        { label: "Part 4: Parameterized and randomized algorithms", url: "lectures/com700/part4-advanced-topics.pdf", kind: "Slides, PDF, 37 pages" },
        { label: "Part 5: Seminar topics and guidelines", url: "lectures/com700/part5-seminars.pdf", kind: "PDF, 2 pages" }
      ],
      note: "Part 2 slides are adapted from the course textbook (Levitin, Introduction to the Design and Analysis of Algorithms, Pearson) and are shared with enrolled students." },
    { code: "CS 4311", title: "Advanced Programming",
      level: "B.Sc. Computer Science, required course, 4 credit hours", term: "Semester 1, 1448 AH",
      summary: "Advanced object-oriented programming in Java: GUI components, event-driven programming, layout managers, 2D graphics, multithreading, networking with sockets and database access with JDBC. Students build a complete GUI database application as their project.",
      topics: [
        "GUI components, part I (weeks 1–3)",
        "Event handling (weeks 4–6)",
        "Graphics and Java 2D (weeks 7–9)",
        "GUI components, part II (week 10)",
        "Multithreading (week 11)",
        "Accessing databases with JDBC (weeks 12–14)",
        "Networking with sockets (week 15)"
      ],
      materials: [
        { label: "Course syllabus", url: "lectures/cs4311/CS4311-syllabus-1448.pdf", kind: "PDF, 2 pages" },
        { label: "Java GUI applications with multithreading: examples", url: "lectures/cs4311/java-gui-multithreading-examples.pdf", kind: "Slides, PDF, 19 pages" },
        { label: "Lab examples and exercises", url: "lectures/cs4311/lab-examples-and-exercises.pdf", kind: "PDF, 3 pages" },
        { label: "Course project guidelines", url: "lectures/cs4311/project-guidelines-1448.pdf", kind: "PDF, 1 page" }
      ],
      note: "Chapter slides follow the course textbook (Deitel & Deitel, Java How to Program, Pearson) and are shared with enrolled students." },
    { code: "CS 4211", title: "Modeling and Simulation",
      level: "B.Sc. Computer Science, with laboratory", term: "",
      summary: "Discrete-event simulation of queuing and inventory systems, Monte Carlo methods, random-number generation and testing, and input and output data analysis, with hands-on modelling in Arena and Excel.",
      topics: [
        "Introduction: definition, brief history, applications, advantages and disadvantages of simulation; simulation software",
        "Discrete-event simulation: single-server and multiple-server queuing systems",
        "Simulation of inventory systems, including the newspaper seller's problem",
        "Monte Carlo simulation and Monte Carlo integration",
        "Random numbers: generation and statistical testing",
        "Simulation input and output data analysis",
        "Laboratory: building and analysing models in Arena"
      ],
      materials: [
        { label: "Lecture 1: Introduction and course outline", url: "lectures/cs4211/lecture01-introduction.pdf", kind: "Slides, PDF, 22 pages" },
        { label: "Lecture 2: Simulation of queuing systems", url: "lectures/cs4211/lecture02-queuing-systems.pdf", kind: "Slides, PDF, 14 pages" },
        { label: "Lecture 3: Single-server queue (grocery store example)", url: "lectures/cs4211/lecture03-single-server-queue.pdf", kind: "Slides, PDF, 11 pages" },
        { label: "Lecture 4: Multiple-server queue (bank with two tellers)", url: "lectures/cs4211/lecture04-multi-server-queue.pdf", kind: "Slides, PDF, 5 pages" },
        { label: "Lecture 4: Worked solution", url: "lectures/cs4211/lecture04-multi-server-queue-solution.pdf", kind: "PDF, 5 pages" },
        { label: "Lecture 5: Simulation of inventory systems", url: "lectures/cs4211/lecture05-inventory-systems.pdf", kind: "Slides, PDF, 6 pages" },
        { label: "Lecture 6: The newspaper seller's problem", url: "lectures/cs4211/lecture06-newspaper-seller.pdf", kind: "Slides, PDF, 4 pages" },
        { label: "Lecture 7: Monte Carlo simulation", url: "lectures/cs4211/lecture07-monte-carlo.pdf", kind: "Slides, PDF, 16 pages" },
        { label: "Lecture 8: Estimating integrals with Monte Carlo", url: "lectures/cs4211/lecture08-monte-carlo-integration.pdf", kind: "Slides, PDF, 9 pages" },
        { label: "Lecture 9: Random numbers", url: "lectures/cs4211/lecture09-random-numbers.pdf", kind: "Slides, PDF, 23 pages" },
        { label: "Lecture 10: Testing random numbers", url: "lectures/cs4211/lecture10-testing-random-numbers.pdf", kind: "Slides, PDF, 25 pages" },
        { label: "Lecture 11: Input and output data analysis", url: "lectures/cs4211/lecture11-input-output-analysis.pdf", kind: "Slides, PDF, 17 pages" },
        { label: "Lab manual", url: "lectures/cs4211/CS4211-lab-manual.pdf", kind: "PDF, 14 pages" },
        { label: "Arena practical exercises", url: "lectures/cs4211/arena-practical-exercises.pdf", kind: "PDF, 4 pages" },
        { label: "Workbook: integration by rectangles vs Monte Carlo", url: "lectures/cs4211/integration-rectangles-vs-monte-carlo.xlsx", kind: "Excel workbook" },
        { label: "Workbook: Monte Carlo integration", url: "lectures/cs4211/integration-monte-carlo.xlsx", kind: "Excel workbook" }
      ],
      note: "Arena software guides are available from Rockwell Automation and through the department lab." }
  ],

  coursesPG: [
    { course: "Advanced Algorithm Design and Analysis (COM 700, Ph.D. in Computing)", where: "Prince Sattam bin Abdulaziz University" },
    { course: "Advanced Programming Languages", where: "Alzaiem Alazhari University" },
    { course: "Advanced Database", where: "Sudan Open University; Alzaiem Alazhari University; University of Science & Technology" },
    { course: "Advanced Object-Oriented Programming", where: "Aljazira University" },
    { course: "Artificial Intelligence", where: "Sudan Open University" },
    { course: "Advanced Operating System Concepts", where: "University of Science & Technology" },
    { course: "Data Mining", where: "Neelain University" }
  ],

  coursesUG: [
    { course: "Advanced Programming (CS 4311)", where: "Prince Sattam bin Abdulaziz University" },
    { course: "Modeling and Simulation (CS 4211)", where: "Prince Sattam bin Abdulaziz University" },
    { course: "Database Principles & Concepts", where: "University of Hail; Arab Open University; Sohar University; Sudan Open University; Alzaiem Alazhari University; PSAU" },
    { course: "Operating Systems Concepts and Design", where: "International University of Africa; Neelain University; University of Hail; Arab Open University; PSAU" },
    { course: "Artificial Intelligence", where: "University of Khartoum; International University of Africa; University of Hail; PSAU" },
    { course: "Java Programming", where: "Arab Open University; University of Hail; PSAU" },
    { course: "Data Structures I & II", where: "International University of Africa; Neelain University; University of Hail" },
    { course: "Programming Languages Principles", where: "International University of Africa" },
    { course: "System Analysis and Design", where: "International University of Africa; Neelain University; University of Hail; Nile College" },
    { course: "C Programming", where: "International University of Africa; University of Hail" },
    { course: "Object-Oriented Programming", where: "University of Hail" },
    { course: "Database Programming", where: "University of Hail; Arab Open University" },
    { course: "Visual Programming I & II", where: "University of Hail; Alzaiem Alazhari University" },
    { course: "Discrete Mathematics & Logical Mathematics", where: "International University of Africa; Neelain University; University of Hail" },
    { course: "Computer Architecture I & II", where: "International University of Africa; University of Hail" },
    { course: "Analysis of Algorithms", where: "International University of Africa" },
    { course: "File Management", where: "International University of Africa" },
    { course: "Software Engineering", where: "International University of Africa; Nile College" },
    { course: "Software Development", where: "Arab Open University" },
    { course: "Structured Programming (Pascal)", where: "International University of Africa; Neelain University" },
    { course: "Concurrency Systems (M301)", where: "Arab Open University" },
    { course: "Network & Data Communication", where: "Sudan University; International University of Africa; Neelain University; University of Hail" },
    { course: "Digital Design", where: "International University of Africa; University of Hail" },
    { course: "Digital Communication (T305)", where: "Arab Open University" },
    { course: "Introduction to Computer Science", where: "University of Khartoum; International University of Africa; University of Hail" },
    { course: "Microsoft Windows & Office", where: "University of Hail" }
  ],

  /* Career milestones shown on the home page. */
  milestones: [
    { year: "1991", text: "Teaching assistant, Department of Computer Science, University of Khartoum" },
    { year: "1996", text: "M.Sc. in Computer Science (Networks & Data Communication), University of Khartoum — best M.Sc. dissertation" },
    { year: "2001", text: "Founded the Computer Department, Faculty of Education, University of Hail" },
    { year: "2004", text: "Ph.D. in Computer Science, Sudan University of Science & Technology; Assistant Professor" },
    { year: "2009", text: "Associate Professor and Dean, Faculty of Computer Science & IT, Alzaiem Alazhari University" },
    { year: "2013", text: "Joined Prince Sattam bin Abdulaziz University" },
    { year: "2015", text: "Head, Department of Computer Science, PSAU" },
    { year: "2016", text: "Full Professor of Computer Science, PSAU" }
  ],

  appointments: [
    { role: "Professor", period: "Oct. 2016 – present", items: [
      "Department of Computer Science, College of Computer Engineering & Sciences, Prince Sattam bin Abdulaziz University, Al-Kharj, Saudi Arabia" ] },
    { role: "Associate Professor", period: "Apr. 2009 – Sept. 2016", items: [
      "Prince Sattam bin Abdulaziz University, Department of Computer Science (Sept. 2013 – Sept. 2016)",
      "Alzaiem Alazhari University, Khartoum, Faculty of Computer Science & IT (Apr. 2009 – Sept. 2013)" ] },
    { role: "Assistant Professor", period: "Dec. 2004 – Apr. 2009", items: [
      "National Ribat University, Khartoum, College of Computer Studies (Feb. 2009 – Apr. 2009)",
      "Sohar University, Sultanate of Oman, Faculty of Computer & IT (Aug. 2008 – Feb. 2009)",
      "University of Hail, Saudi Arabia, Computer Department, Faculty of Education (Dec. 2004 – Aug. 2008)",
      "Part-time: Arab Open University, Hail (2006 – 2007); Sudan University of Science & Technology (2004 – 2009); Open University of Sudan (2004 – 2009)" ] },
    { role: "Lecturer", period: "1996 – 2004", items: [
      "University of Hail, Computer Department, Faculty of Education (1998 – 2004)",
      "Neelain University, Khartoum, School of Mathematical Sciences (1996 – 1998)",
      "Part-time (1996 – 1998): University of Khartoum, Sudan University of Science & Technology, International University of Africa" ] },
    { role: "Teaching Assistant", period: "May 1991 – Jan. 1996", items: [
      "University of Khartoum, Department of Computer Science (May 1991 – Aug. 1993)",
      "International University of Africa, Khartoum (Sept. 1993 – Jan. 1996)" ] },
    { role: "Part-time teaching and external examining", period: "2004 – present", items: [
      "Sudan Open University, Aljazeera University, Nile College and University of Science & Technology, Sudan (2009 – present)",
      "External examiner for Ph.D. and M.Sc. students at the University of Science & Technology, Neelain University, Al-Ribat University and the Sudan Academy of Sciences (2004 – present)" ] }
  ],

  leadership: [
    { role: "Head, Department of Computer Science", period: "Feb. 2015 – 2017", where: "College of Computer Engineering & Sciences, Prince Sattam bin Abdulaziz University" },
    { role: "Dean, Faculty of Computer Science & IT", period: "May 2009 – May 2013", where: "Alzaiem Alazhari University, Khartoum — co-founder of the faculty" },
    { role: "Founding Head, Computer Department", period: "Aug. 2001 – 2008", where: "Faculty of Education, University of Hail, Saudi Arabia" },
    { role: "Founding Manager, Computer Center", period: "Aug. 1997 – 1998", where: "Neelain University, Khartoum" },
    { role: "Senior Programmer", period: "1993 – 1996", where: "International University of Africa, Khartoum" },
    { role: "Coordinator, Computer Labs", period: "1991 – 1993", where: "School of Mathematical Sciences, University of Khartoum" }
  ],

  service: [
    { heading: "Accreditation, quality assurance and planning", items: [
      "Contributed to ABET accreditation of the College of Computer Engineering & Sciences, PSAU (2018).",
      "Prepared the NCAAA accreditation requirements for the College of Computer Engineering & Sciences, PSAU.",
      "Developed the strategic plan of the College of Computer Engineering & Sciences, PSAU.",
      "Member of curriculum and quality-assurance teams for ten consecutive years, developing and implementing procedures within university quality systems.",
      "Member of the higher committee and head of several sub-committees for the strategic plan of Alzaiem Alazhari University (2008 – 2010).",
      "Creator, editor and evaluator of computer studies curricula since 2005; developed undergraduate and postgraduate study plans at Alzaiem Alazhari University and PSAU." ] },
    { heading: "National and external roles", items: [
      "Representative of the Sudanese Ministry of Higher Education evaluating computer science and IT programmes at the Canadian College in Sudan (2009 – 2013), Emirates Sudan College (2012 – 2013) and Jordan Sudanese College (2012 – 2013).",
      "External examiner, computer science and IT programmes, College of Computer Studies, National Ribat University (2009 – 2013).",
      "Consultant, National Information Centre, Sudan (2011 – 2013): assessment and review of Sudanese IT policies and services.",
      "Consultant, Students Support Fund, Sudan (1994 – 1996): management of computer systems and the network.",
      "Member, Higher Committee for Computerizing the Work of the Ministry of Education, Saudi Arabia (2000 – 2006)." ] },
    { heading: "Councils and committees", items: [
      "Member, Scientific Council of Prince Sattam bin Abdulaziz University (2014 – 2018).",
      "Member, Council of Colleges of Computing and Information Society in Arab Countries (CCIS), Association of Arab Universities (2011 – 2013).",
      "Member, Academic Council for Computer Studies, Ministry of Higher Education, Sudan (2009 – 2013).",
      "Member, Council of Computer Departments in Saudi Teachers' Colleges, evaluating the academic system, curricula and outputs across 18 colleges (2001 – 2006).",
      "Member of department and college councils at the University of Hail, Alzaiem Alazhari University, Sohar University and PSAU; head or member of many quality-assurance and assessment committees." ] },
    { heading: "Editorial roles and memberships", items: [
      "Editorial Board Member, International Journal of Computation and Applied Sciences (IJOCAAS).",
      "Member, Association for Computing Machinery (ACM), since March 2002.",
      "Member, EuroAfrica-ICT Initiative, since 2011.",
      "Member of the EDAS, TrackChair and EasyChair conference-management groups." ] }
  ],

  awards: [
    { title: "Superior Work Performance Award", year: "2008", where: "Teachers College, University of Hail, Saudi Arabia" },
    { title: "Best M.Sc. Dissertation", year: "1996", where: "Faculty of Mathematical Sciences, University of Khartoum (Computer Networks and Data Communication)" }
  ],

  events: [
    { name: "Invited discussion session “Scientific publishing: obstacles and solutions”, Deanship of Graduate Studies and Scientific Research, Imam Abdulrahman Bin Faisal University (College of Science and Humanities, Jubail), online", date: "Feb. 2021", role: "Invited speaker" },
    { name: "Fifth International e-Learning Conference (ECONF 2015), University of Bahrain", date: "Oct. 2015", role: "Scientific committee member, reviewer and presenter" },
    { name: "Fourth International e-Learning Conference (ECONF 2013), University of Bahrain", date: "May 2013", role: "Scientific committee member, reviewer and presenter" },
    { name: "Second Workshop on e-Learning, Ministry of Higher Education, Sudan", date: "Apr. 2013", role: "Keynote speaker and steering committee member" },
    { name: "International Arab Conference on Information Technology (ACIT 2012), Zarqa University, Jordan", date: "Dec. 2012", role: "Scientific committee member and session chair" },
    { name: "Annual meeting of the Deans of Computer and IT Arab Colleges, Zarqa University, Jordan", date: "Dec. 2012", role: "Represented Alzaiem Alazhari University" },
    { name: "12th International Arab Conference on Information Technology (ACIT 2011), Naif Arab University for Security Sciences, Riyadh", date: "Dec. 2011", role: "Scientific committee member" },
    { name: "Annual meeting of the Deans of Computer and IT Arab Colleges, Naif Arab University for Security Sciences, Riyadh", date: "Dec. 2011", role: "Represented Alzaiem Alazhari University" },
    { name: "Second International Conference on E-Applications in Developing Countries (ICEA 2011)", date: "Nov. 2011", role: "Steering committee member" },
    { name: "Student Assessment Workshop, University of Science & Technology, Omdurman", date: "Jan. 2011", role: "Keynote speaker" },
    { name: "E-Learning in Sudan Workshop, Alzaiem Alazhari University", date: "June 2010", role: "Organiser and keynote speaker" },
    { name: "5th Seminar in E-Learning, Taibah University, Al-Madina", date: "May 2008", role: "Participant" },
    { name: "Annual workshops evaluating the academic system of computer departments in Saudi Teachers' Colleges (Riyadh, Abha, Jazan)", date: "2002 – 2005", role: "Represented Hail Teachers' College" },
    { name: "Electronic School Conference, Computer Consortium, Hail", date: "Dec. 2002", role: "Presenter" },
    { name: "Workshop for computerizing the work of the Deputy for Teachers' Colleges, Ministry of Education, Riyadh", date: "Jan. 2002", role: "Member" },
    { name: "National Information Network Conference, Khartoum", date: "Apr. 1994", role: "Presenter" },
    { name: "Workshops for the Information Network in Sudan, National Committee for Information Network", date: "1992", role: "Member" }
  ],

  /* Photos shown on the Experience page (files in assets/img/gallery/). */
  gallery: [
    { src: "assets/img/gallery/forum-panel.jpg", caption: "Panel session at the Scientific Forum, Deanship of Student Affairs, Prince Sattam bin Abdulaziz University" },
    { src: "assets/img/gallery/honouring-ceremony.jpg", caption: "Annual honouring ceremony “Giving and Loyalty 2”, Prince Sattam bin Abdulaziz University" },
    { src: "assets/img/gallery/honouring-group.jpg", caption: "Honourees at the annual honouring ceremony “Giving and Loyalty 2”" },
    { src: "assets/img/gallery/talk-scientific-publishing.jpg", caption: "Announcement of the invited session “Scientific publishing: obstacles and solutions”, Imam Abdulrahman Bin Faisal University, February 2021" }
  ],

  systems: [
    { name: "Alzaiem Alazhari E-University Project", when: "2009 – ongoing", what: "Team leader: university systems, web applications and e-learning systems", tech: "Oracle, SQL Server, .NET (VB, VC++, C#), PHP, MySQL" },
    { name: "Wide-area network for Hail Teachers' Colleges", when: "2002", what: "Head of the team that planned, installed and configured the WAN", tech: "Operating systems, networking, peripheral configuration" },
    { name: "University Academic & Registration System", when: "2001", what: "Credit-hour system adopted as the standard for Saudi Teachers' Colleges", tech: "Oracle, SQL Server, Visual Basic; distributed database" },
    { name: "University Admission System", when: "1999", what: "Standard admission system for Saudi Teachers' Colleges", tech: "Visual Basic, Access" },
    { name: "Hail Prize website", when: "1999", what: "Public website for the Hail Prize, Saudi Arabia", tech: "VBScript, JavaScript, HTML" },
    { name: "Personnel and payroll systems", when: "1998", what: "Faculty of Education, University of Hail", tech: "Visual Basic, Access" },
    { name: "Information Network System", when: "1995", what: "Students Support Fund, Khartoum", tech: "FoxPro, Novell NetWare" },
    { name: "Information System", when: "1993", what: "International University of Africa", tech: "FoxPro" },
    { name: "Accountancy System", when: "1992", what: "Private sector, Sudan", tech: "FoxPro" }
  ]
};
