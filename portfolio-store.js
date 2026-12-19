(() => {
  const STORAGE_KEY = "kb_portfolio_data_v1";
  const ADMIN_AUTH_KEY = "kb_admin_unlocked_v1";
  // SHA-256 of default passcode "admin123" — replace with your own hash before deploying
  const PASSCODE_HASH =
    "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9";

  const DEFAULT_DATA = {
    profile: {
      name: "Kendrix Brosas",
      location: "Liliw, Laguna Philippines",
      role: "Full Stack Web Developer",
      secondaryRole: "College Instructor",
      phone: "+639664179718",
      email: "brosaskndrx05@gmail.com",
      heroImage: "images/hero-image.png",
      available: true,
      about: [
        "I’m a dedicated Full-Stack Developer and College Instructor with a passion for creating innovative web and mobile applications.",
        "With a Bachelor’s degree in Information Technology and a strong focus on Web and Mobile Application Development, I bring a comprehensive understanding of both frontend and backend technologies to every project. From crafting responsive, user-friendly interfaces to optimizing backend performance, I strive to deliver high-quality, scalable, and user-centric applications.",
        "In addition to my development work, I serve as a College Instructor, where I teach and mentor students in web and mobile technologies, helping them bridge the gap between theory and real-world application. I am also skilled in graphic design and have a keen eye for detail, enabling me to create visually compelling interfaces that enhance overall user experience."
      ],
      socials: {
        github: "https://www.github.com/kndrxxe",
        facebook: "https://www.facebook.com/KendrixBrosas",
        instagram: "https://www.instagram.com/kndrxxe",
        linkedin: "https://www.linkedin.com/in/kendrixbrosas"
      }
    },
    techStack: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "JavaScript", icon: "js" },
      { name: "PHP", icon: "php" },
      { name: "MySQL", icon: "mysql" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "C Sharp", icon: "cs" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "GitHub", icon: "github" },
      { name: "Kali Linux", icon: "kali" }
    ],
    experience: [
      {
        title: "College Instructor",
        subtitle: "",
        org: "Pamantasan ng Lungsod ng San Pablo",
        year: "2025",
        active: true
      },
      {
        title: "BS Information Technology",
        subtitle: "",
        org: "LSPU - San Pablo City Campus",
        year: "2024",
        active: false
      },
      {
        title: "Web Development Intern",
        subtitle: "",
        org: "San Antonio Construction Services",
        year: "2024",
        active: false
      },
      {
        title: "Public Information Officer",
        subtitle: "Computer Club",
        org: "LSPU - San Pablo City Campus",
        year: "2022",
        active: false
      },
      {
        title: "Production Operator",
        subtitle: "",
        org: "Canon Business Machines Philippines Inc.",
        year: "2020",
        active: false
      },
      {
        title: "Freelance Video Editor",
        subtitle: "",
        org: "John Melo Sports, News and Entertainment",
        year: "2019",
        active: false
      }
    ],
    certificates: [
      {
        title: "Ethical Hacker",
        issuer: "Cisco Networking Academy",
        url: "https://drive.google.com/file/d/1npLeKEMq_iZBlpP-ldJbfmtA0wreRbq1/view"
      },
      {
        title: "Networking Devices and Initial Configuration",
        issuer: "Cisco Networking Academy",
        url: "https://drive.google.com/file/d/1VFU4Kos64483ZbgpkhsJgDjdd93JyRWB/view"
      },
      {
        title: "Lean Six Sigma White Belt",
        issuer: "The Council for Six Sigma Certification (CSSC)",
        url: "https://drive.google.com/file/d/1-270glVCDFVTWiNMBas_-Qet6kUUcovz/view"
      },
      {
        title: "Cybersecurity Fundamentals",
        issuer: "IBM SkillsBuild",
        url: "https://drive.google.com/file/d/1TcR4sUTQEm_V8qWpXO3k_GoqXV1c9Npt/view"
      },
      {
        title: "Networking Basics",
        issuer: "Cisco Networking Academy",
        url: "https://drive.google.com/file/d/1aVdir9E3JtnsNgYHmBiTPqPm7WEPxlrT/view"
      },
      {
        title: "Using Computer and Mobile Devices",
        issuer: "Cisco Networking Academy",
        url: "https://drive.google.com/file/d/1ZBHTgA1xUjbudRdw0Rn_ixB6mplPKp4j/view"
      },
      {
        title: "Cyber Threat Management",
        issuer: "Cisco Networking Academy",
        url: "https://drive.google.com/file/d/1-qFaqT9voTojqnm_ZW8fB6NNG7A-FOXm/view"
      },
      {
        title: "Operating Systems Basics",
        issuer: "Cisco Networking Academy",
        url: "https://drive.google.com/file/d/1-gHFjcKRbDjLSbd05F11nRQcwPL1glpF/view"
      },
      {
        title: "Introduction to Cybersecurity",
        issuer: "Cisco Networking Academy",
        url: "https://drive.google.com/file/d/1QTJbW-hZr5OFVcnW2_3--c0H2UX0wIvt/view"
      },
      {
        title: "Computer Hardware Basics",
        issuer: "Cisco Networking Academy",
        url: "https://drive.google.com/file/d/1zlbFS5mAjk13v-SlstK5feTXlbOVCcJ5/view"
      },
      {
        title: "Introduction to CSS",
        issuer: "Technical Education and Skills Development Authority (TESDA)",
        url: "https://drive.google.com/file/d/12xdgyf8B_bJ9Kxa1pNKxSZ8x-3VyGk3S/view"
      },
      {
        title: "Maintaining Computer Systems and Networks",
        issuer: "Technical Education and Skills Development Authority (TESDA)",
        url: "https://drive.google.com/file/d/135_TjyHeVVZPgfBq4cs2E1Ylx-zOvs6g/view"
      },
      {
        title: "Setting Up Computer Networks",
        issuer: "Technical Education and Skills Development Authority (TESDA)",
        url: "https://drive.google.com/file/d/1P-RLc4DofDEjgTM5ogsvFySUimfr78i6/view"
      },
      {
        title: "Setting Up Computer Servers",
        issuer: "Technical Education and Skills Development Authority (TESDA)",
        url: "https://drive.google.com/file/d/19Jn-wr86bgByNCYe8l87qB9hQly3ooon/view"
      },
      {
        title: "Installing and Configuring Computer Systems",
        issuer: "Technical Education and Skills Development Authority (TESDA)",
        url: "https://drive.google.com/file/d/12ycnXFBlh-Vy_sB9T1rlKeaRVW0iizBb/view"
      }
    ]
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...parsed,
        profile: { ...DEFAULT_DATA.profile, ...(parsed.profile || {}) },
        socials: { ...DEFAULT_DATA.profile.socials, ...((parsed.profile && parsed.profile.socials) || {}) }
      };
    } catch {
      return cloneDefault();
    }
  }

  function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function isUnlocked() {
    return sessionStorage.getItem(ADMIN_AUTH_KEY) === "1";
  }

  async function sha256Hex(value) {
    const buf = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(value)
    );
    return [...new Uint8Array(buf)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  async function unlock(passcode) {
    const hash = await sha256Hex(passcode);
    if (hash === PASSCODE_HASH) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
      return true;
    }
    return false;
  }

  function lock() {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
  }

  window.PortfolioStore = {
    loadData,
    saveData,
    resetData: () => {
      const fresh = cloneDefault();
      saveData(fresh);
      return fresh;
    },
    isUnlocked,
    unlock,
    lock,
    sha256Hex
  };
})();