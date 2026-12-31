function Skills() {
  const skillGroups = [
    {
      category: "Data Analysis",
      skills: ["Excel", "SQL", "Python"],
    },
    {
      category: "Data Visualization",
      skills: ["Power BI", "Data Storytelling"],
    },
    {
      category: "Web Development",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
  ];

  return (
    <section className="page-container">
      <h1>Skills</h1>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.category}>
            <h2>{group.category}</h2>

            {group.skills.map((skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
