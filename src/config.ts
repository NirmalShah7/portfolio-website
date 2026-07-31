export const config = {
    developer: {
        name: "Nirmal",
        fullName: "Nirmal Shah",
        title: "Software Developer & Full-Stack Web Developer",
        description: "A passionate student and developer crafting modern web experiences. I build scalable full-stack applications and love turning ideas into clean, functional code."
    },
    social: {
        github: "NirmalShah7",
        email: "shahnirmal005@gmail.com",
        location: "Chennai, India"
    },
    about: {
        title: "About Me",
        description: "Hey, I'm Nirmal Shah — a student by day, developer by passion. I specialize in full-stack web development, building everything from sleek frontends to robust backends. I love solving real-world problems through code, constantly learning new technologies, and pushing my skills further. Whether it's crafting responsive UIs or architecting database systems, I'm all in. Currently based in Chennai, I'm on a journey to become a top-tier software engineer."
    },
    experiences: [
        {
            position: "Student & Developer",
            company: "Self-Driven Learning",
            period: "2024 - Present",
            location: "Chennai, India",
            description: "Building full-stack web applications and expanding software development skills through hands-on projects and continuous learning.",
            responsibilities: [
                "Developing responsive web applications with modern frameworks",
                "Building RESTful APIs and database-driven backends",
                "Learning and implementing new technologies",
                "Contributing to personal and collaborative coding projects"
            ],
            technologies: ["React", "Node.js", "TypeScript", "MongoDB", "Express", "TailwindCSS"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "Smart NFC-Based Attendance System",
            category: "Full Stack / IoT",
            technologies: "React, Node.js, Express.js, MongoDB, REST APIs, NFC",
            image: "/images/nfc-attendance.png",
            description: "Built an NFC-enabled attendance system with smartphone authentication and real-time logging across 300+ student records, reducing manual attendance errors by 40%. Implemented secure token validation with encrypted metadata and role-based access control for 3 user roles."
        },
        {
            id: 2,
            title: "Argo Ocean Data AI Chatbot",
            category: "AI / LLM",
            technologies: "Python, React, Node.js, Vector Databases, LLM APIs, REST APIs",
            image: "/images/argo-chatbot.png",
            description: "Developed a RAG-based AI chatbot with vector embeddings and LLM inference over 1,000+ oceanographic records, achieving ~85% query accuracy. Built anomaly-detection alerts for temperature, salinity, and depth-pressure variations across 5,000+ data points."
        },
        {
            id: 3,
            title: "Palm Payment System",
            category: "Biometrics / Security",
            technologies: "Python, C++, OpenCV, OAuth 2.0, JWT, PostgreSQL",
            image: "/images/palm-payment.png",
            description: "Designing a palm-vein biometric system for secure contactless payments (200+ test transactions), achieving ~2% false-acceptance and ~3% false-rejection rates. Implementing multi-layered security with tokenization and session management guided by threat modeling."
        },
        {
            id: 4,
            title: "Silent Data Loss Detector",
            category: "Security / C++",
            technologies: "C++, CMake, SQLite",
            image: "/images/sdl-detector.png",
            description: "Developed a C++ file-integrity monitoring tool that creates cryptographic hash baselines of files and verifies them over time, detecting single-byte changes, silent data corruption, and unauthorized modifications. Implemented persistent baseline storage with SQLite and a cross-platform CMake build system."
        }
    ],
    contact: {
        email: "shahnirmal005@gmail.com",
        github: "https://github.com/NirmalShah7",
        linkedin: "https://www.linkedin.com/in/nirmal-shah-4b238031a",
        twitter: "https://x.com/NirmalShah46904",
        facebook: "https://www.facebook.com/share/1JZNpvBaWd/",
        instagram: "https://www.instagram.com/dev_shah3"
    },
    skills: {
        develop: {
            title: "FULL-STACK DEV",
            description: "Building modern web applications end-to-end",
            details: "Creating responsive, performant frontends with React and robust backends with Node.js. Experienced in database design, API development, and deploying scalable applications.",
            tools: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "Express", "TailwindCSS", "REST APIs", "Git", "JavaScript"]
        },
        design: {
            title: "SOFTWARE DEVELOPMENT",
            description: "Clean code & problem solving",
            details: "Passionate about writing maintainable code, solving complex problems, and continuously learning new technologies to build better software.",
            tools: ["JavaScript", "TypeScript", "Python", "C++", "Data Structures", "Algorithms", "Problem Solving", "OOP", "System Design"]
        }
    }
};