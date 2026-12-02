 
import { useState } from "react";

const courses = [
  {
    id: 1,
    title: "Ethical Hacking Fundamentals",
    category: "Ethical Hacking",
    level: "Beginner",
    duration: "6 Weeks",
    price: 999,
    icon: "🛡️",
    description:
      "Understand ethical hacking, reconnaissance, vulnerabilities and basic penetration testing.",
    tag: "POPULAR",
  },
  {
    id: 2,
    title: "Network Security Essentials",
    category: "Network Security",
    level: "Beginner",
    duration: "4 Weeks",
    price: 799,
    icon: "🌐",
    description:
      "Learn network protection, firewalls, protocols and common network attacks.",
    tag: "START HERE",
  },
  {
    id: 3,
    title: "Cloud Security",
    category: "Cloud Security",
    level: "Intermediate",
    duration: "8 Weeks",
    price: 1499,
    icon: "☁️",
    description:
      "Explore cloud security concepts, IAM, access control and cloud protection.",
    tag: "FEATURED",
  },
  {
    id: 4,
    title: "Digital Forensics",
    category: "Digital Forensics",
    level: "Intermediate",
    duration: "6 Weeks",
    price: 1299,
    icon: "🔍",
    description:
      "Discover digital evidence collection, investigation and forensic analysis.",
    tag: "TRENDING",
  },
  {
    id: 5,
    title: "Malware Analysis",
    category: "Threat Analysis",
    level: "Advanced",
    duration: "10 Weeks",
    price: 1999,
    icon: "💻",
    description:
      "Understand malicious software behaviour and learn basic malware analysis techniques.",
    tag: "ADVANCED",
  },
  {
    id: 6,
    title: "Cyber Defense & SOC",
    category: "Security Operations",
    level: "Intermediate",
    duration: "8 Weeks",
    price: 1599,
    icon: "⚡",
    description:
      "Learn security monitoring, incident detection and SOC fundamentals.",
    tag: "CAREER SKILL",
  },
];

const levels = ["All", "Beginner", "Intermediate", "Advanced"];

function Courses() {
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [search, setSearch] = useState("");
  const [enrolled, setEnrolled] = useState([]);

  const filteredCourses = courses.filter((course) => {
    const matchesLevel =
      selectedLevel === "All" || course.level === selectedLevel;

    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.category.toLowerCase().includes(search.toLowerCase());

    return matchesLevel && matchesSearch;
  });

  function enrollCourse(course) {
    const savedCourses =
      JSON.parse(localStorage.getItem("cybermart-enrollments")) || [];

    if (savedCourses.some((item) => item.id === course.id)) {
      return;
    }

    const updatedCourses = [...savedCourses, course];

    localStorage.setItem(
      "cybermart-enrollments",
      JSON.stringify(updatedCourses)
    );

    setEnrolled((previous) => [...previous, course.id]);
  }

  return (
    <main className="academy-page">

      {/* HERO SECTION */}
      <section className="academy-hero">
        <span className="academy-label">
          ✦ CYBERMART LEARNING CENTER
        </span>

        <h1>
          Upgrade Your <span>Cyber Skills.</span>
        </h1>

        <p>
          Learn cybersecurity from the fundamentals to advanced
          concepts. Build knowledge and prepare for your digital future.
        </p>

        <div className="academy-stats">
          <div>
            <strong>06+</strong>
            <span>Learning Paths</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Skill Levels</span>
          </div>

          <div>
            <strong>100%</strong>
            <span>Learn at Your Pace</span>
          </div>
        </div>
      </section>

      {/* COURSE EXPLORER */}
      <section className="academy-content">

        <div className="academy-heading">
          <div>
            <span className="academy-small-label">
              EXPLORE & LEARN
            </span>
            <h2>Discover Your Next Skill</h2>
          </div>

          <span className="course-count">
            {filteredCourses.length} Courses Available
          </span>
        </div>

        {/* SEARCH */}
        <div className="academy-search">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search cybersecurity courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* LEVEL FILTER */}
        <div className="level-filters">
          {levels.map((level) => (
            <button
              key={level}
              className={
                selectedLevel === level
                  ? "level-btn selected-level"
                  : "level-btn"
              }
              onClick={() => setSelectedLevel(level)}
            >
              {level}
            </button>
          ))}
        </div>

        {/* COURSE CARDS */}
        <div className="academy-grid">

          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => {
              const isEnrolled = enrolled.includes(course.id);

              return (
                <article className="academy-card" key={course.id}>

                  <div className="academy-card-visual">
                    <span className="academy-tag">
                      {course.tag}
                    </span>

                    <span className="academy-icon">
                      {course.icon}
                    </span>

                    <span className="academy-orbit"></span>
                  </div>

                  <div className="academy-card-details">

                    <span className="academy-category">
                      {course.category}
                    </span>

                    <h3>{course.title}</h3>

                    <p>{course.description}</p>

                    <div className="course-meta">
                      <span>◷ {course.duration}</span>
                      <span>✦ {course.level}</span>
                    </div>

                    <div className="academy-card-bottom">
                      <strong>
                        ₹{course.price.toLocaleString("en-IN")}
                      </strong>

                      <button
                        className={
                          isEnrolled
                            ? "enrolled-btn"
                            : "enroll-btn"
                        }
                        disabled={isEnrolled}
                        onClick={() => enrollCourse(course)}
                      >
                        {isEnrolled ? "Enrolled ✓" : "Enroll Now →"}
                      </button>
                    </div>

                  </div>
                </article>
              );
            })
          ) : (
            <div className="academy-empty">
              <span>🔍</span>
              <h3>No courses found</h3>
              <p>Try another course name or skill level.</p>
            </div>
          )}

        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="academy-banner">
        <span>🛡️ BUILD YOUR FUTURE</span>
        <h2>Your Cybersecurity Journey Starts Here.</h2>
        <p>
          Learn new skills, explore new technologies and
          become more confident in cybersecurity.
        </p>
      </section>

    </main>
  );
}

export default Courses;
