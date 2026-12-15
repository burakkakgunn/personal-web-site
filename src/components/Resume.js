import React, { Component } from "react";
import Slide from "react-awesome-reveal";

class Resume extends Component {
  render() {
    if (!this.props.data) return null;

    const education = this.props.data.education.map(function (education) {
      return (
        <div key={education.school}>
          <h3>{education.school}</h3>
          <p className="info">
            {education.degree} <span>&bull;</span>
            <em className="date">{education.graduated}</em>
          </p>
          <p>{education.description}</p>
        </div>
      );
    });

    const work = this.props.data.work.map(function (work) {
      return (
        <div key={work.company}>
          <h3>{work.company}</h3>
          <p className="info">
            {work.title}
            <span>&bull;</span> <em className="date">{work.years}</em>
          </p>
          <p>{work.description}</p>
        </div>
      );
    });

    const rawSkills = this.props.data.skills || [];
    const skillGroups =
      rawSkills.length > 0 && Array.isArray(rawSkills[0].items)
        ? rawSkills
        : [
            {
              category: "Technical Skills",
              items: rawSkills.map((skill) => skill.name).filter(Boolean),
            },
          ];

    const skills = skillGroups.map((group) => (
      <div className="skill-group" key={group.category}>
        <h4 className="skill-group-title">{group.category}</h4>
        <ul className="skill-tags">
          {group.items.map((item) => (
            <li className="skill-tag" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ));

    return (
      <section id="resume">
        <Slide left duration={1300}>
          <div className="row education">
            <div className="three columns header-col">
              <h1>
                <span>Education</span>
              </h1>
            </div>

            <div className="nine columns main-col">
              <div className="row item">
                <div className="twelve columns">{education}</div>
              </div>
            </div>
          </div>
        </Slide>

        <Slide left duration={1300}>
          <div className="row work">
            <div className="three columns header-col">
              <h1>
                <span>Work</span>
              </h1>
            </div>

            <div className="nine columns main-col">{work}</div>
          </div>
        </Slide>

        <Slide left duration={1300}>
          <div className="row skill">
            <div className="three columns header-col">
              <h1>
                <span>Skills</span>
              </h1>
            </div>

            <div className="nine columns main-col">
              <div className="skill-groups">{skills}</div>
            </div>
          </div>
        </Slide>
      </section>
    );
  }
}

export default Resume;
