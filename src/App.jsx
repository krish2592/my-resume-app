import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const skills = [
    "JavaScript",
    "TypeScript",
    "NodeJs",
    "DSA",
    "REACT",
    "Postgresql",
    "MongoDB",
    "Git",
    "AWS",
    "Redis",
    "Basic AI/ML",
    "Core Java",
    "Basic Python",
  ];

  const hobbies = [
    "Badminton",
    "Chess",
    "Watching Movies",
    "Listening Music",
    "Gardnening"
  ];

  const others = [
    "1st Prize in Departmental and College Technical Fest",
    "Memebers of National Service Scheme",
    "Participated in College Environment Program",
    "Participated in Cancer Awareness Program",
    "Mentoring Students",
    "Member in Various College and Departmental Fest",
    "etc"
  ];

  return (
    <>
      <div className='main-container'>
        <div className="a4-page">
          <section>
            <div className='name-photo-container'>
              <div className='name_header'>
                <div className='name'>
                  Sachin Kumar
                </div>
              </div>
              <div className='profile_pic photoBox phtoStyleR1 photoMedium'>
                <img id='profile_pic_css' src='/photo_profile.jpg' alt='profile' />
              </div>
            </div>

            <div className="add_section">
              <div className="address">
                <span className="address-text">
                  Nagar Panchayat Nauhatta Ward No 05, Saharsa, Bihar, 852123
                </span>

                <span className="contact-info">
                  <span>
                    <i className="fa fa-phone" aria-hidden="true"></i>
                    &nbsp;+91-8920523740
                  </span>

                  <span>
                    <i className="fa fa-envelope" aria-hidden="true"></i>
                    &nbsp;
                    <a href="mailto:sachink9225s@gmail.com">
                      sachink9225s@gmail.com
                    </a>
                  </span>
                </span>
              </div>
            </div>
          </section>
          <section
            className="content-section section summarySection"
            data-cg-sec="summary"
          >
            <div className="contentBox">
              <h2 className="heading">
                <span className="headingIcon">
                  <i className="fa fa-user" aria-hidden="true"></i>
                </span>
                Summary
              </h2>
            </div>
            <div className="description">
              <p>
                Experienced in software, electrical, and teaching domains, with a strong ability to integrate knowledge across disciplines, think analytically, and apply cross-functional solutions to complex technical challenges.
              </p>
            </div>
          </section>

          <section className="content-section section skills" data-cg-sec="skills">
            <article className="skills">
              <h2 className="heading">
                <span className="headingIcon">
                  <i className="fa fa-bar-chart" aria-hidden="true"></i>
                </span>
                Skills
              </h2>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="sectionDetails skillRounded">
                {skills.map((skill, index) => (
                  <li
                    key={index}
                    className="sectionDetails"
                    data-cg-field="skills"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </section>

          <section className="content-section section education" data-cg-sec="education">
            <div className="contentBox">
              <h2 className="heading">
                <span className="headingIcon">
                  <i className="fa fa-mortar-board" aria-hidden="true"></i>
                </span>
                Education
              </h2>

              {/* M.Tech */}
              <div className="sectionDetails sectionList" data-cg-para="0">
                <div className="data">
                  <h3 className="company" data-cg-prop="eduSchoolOrUniv">
                    IIT (ISM) Dhanbad, IIT
                  </h3>

                  <span className="date" data-cg-prop="eduDate">
                    Sep 2019
                  </span>

                  <h4 className="degree-field" data-cg-field="eduDegreeSpcl">
                    Master in Technology - Power System Engineering, CGPA: 9.23
                  </h4>

                  <span className="city-state" data-cg-prop="eduCityOrState">
                    Dhanbad, Jharkhand
                  </span>
                </div>

                <div className="description" data-cg-field="description">
                  <p>
                    <strong>Research Project:</strong>
                  </p>

                  <p>
                    Modeling and Analysis of a Voltage Source Inverter-Based Microgrid
                  </p>

                  <br />

                  <p>
                    <strong>Problem Statement:</strong>
                  </p>

                  <p>
                    To address the dynamic response issues occurring during the
                    transition to islanded (independent) mode operation in a microgrid.
                  </p>

                  <br />

                  <p>
                    <strong>Solution/Outcome:</strong>
                  </p>

                  <p>
                    Developed a state-space model of a microgrid to analyze and improve
                    its dynamic response during mode switching. The model incorporated
                    the dynamics of converters, network components, and loads. The
                    project involved the design of filters and controllers to enhance
                    system performance, as well as the study of transient stability and
                    overall dynamic behavior of the microgrid under various operating
                    conditions.
                  </p>
                </div>
              </div>

              {/* B.Tech */}
              <div className="sectionDetails sectionList" data-cg-para="1">
                <div className="data">
                  <h3 className="company" data-cg-prop="eduSchoolOrUniv">
                    Giani Zail Singh College of Engineering and Technology,
                    Maharaja Ranjit Singh Punjab Technical University
                  </h3>

                  <span className="date" data-cg-prop="eduDate">
                    Jun 2015
                  </span>

                  <h4 className="degree-field" data-cg-field="eduDegreeSpcl">
                    Bachelor of Technology - Electrical Engineering, 72.48%
                  </h4>

                  <span className="city-state" data-cg-prop="eduCityOrState">
                    Bathinda, Punjab
                  </span>
                </div>

                <div className="description" data-cg-field="description">
                  <p>
                    Completed a full-time B.Tech in Electrical Engineering from one of
                    the most prestigious and the first government engineering colleges in
                    Punjab.
                  </p>

                  <br />

                  <p>
                    <strong>Project:</strong>
                  </p>

                  <p>
                    Load flow and short-circuit analysis using ETAP and MATLAB on the
                    IEEE 11-bus system.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="content-section section experience" data-cg-sec="experience">
            <div className="contentBox">
              <h2 className="heading">
                <span className="headingIcon">
                  <i className="fa fa-briefcase" aria-hidden="true"></i>
                </span>
                Experience
              </h2>

              <div className="sectionDetails" data-cg-para="0">
                <div className="data">
                  <div className="dataRow" data-cg-field="employer">
                    <h3 className="company">IIT Bhilai</h3>
                    <span>, </span>
                    <h4 className="job-title">Project Associate</h4>
                    <span className="date" data-cg-prop="expDate">
                      Aug 2023 - Aug 2024
                    </span>
                  </div>
                  <span className="city-state" data-cg-prop="expCityOrState">
                    Bhilai, Chhattisgarh
                  </span>
                </div>

                <div className="description" data-cg-field="description">
                  <p>
                    Developing a Queryable Searchable Encryption solution for NoSQL
                    databases, enabling secure data storage and efficient encrypted
                    search operations.
                  </p>
                </div>
              </div>

              <div className="sectionDetails" data-cg-para="1">
                <div className="data">
                  <div className="dataRow">
                    <h3 className="company">Rigbot Solution Private Limited</h3>
                    <span>, </span>
                    <h4 className="job-title">Backend Developer</h4>
                    <span className="date">Oct 2022 - Apr 2023</span>
                  </div>
                  <span className="city-state">Bengaluru, Karnataka</span>
                </div>

                <div className="description">
                  <p>
                    Contributed to a logistics platform for U.S.-based truck carriers as
                    a Backend Developer. Developed scalable backend APIs using
                    TypeScript/JavaScript, optimized PostgreSQL database queries,
                    designed and maintained database schemas, integrated third-party
                    services, and performed code reviews. Implemented Google API
                    services, driver manual session management features, and payment
                    gateway integrations.
                  </p>
                </div>
              </div>

              <div className="sectionDetails" data-cg-para="2">
                <div className="data">
                  <div className="dataRow">
                    <h3 className="company">Function Up</h3>
                    <span>, </span>
                    <h4 className="job-title">Backend Developer Trainee</h4>
                    <span className="date">Sep 2021 - Mar 2022</span>
                  </div>
                  <span className="city-state">Bengaluru, Karnataka</span>
                </div>

                <div className="description">
                  <p>
                    Designed and developed multiple full-stack web applications,
                    including a Product Management System, URL Shortener,
                    Book Management System, College Internship Portal,
                    and Blogging Platform, leveraging JavaScript, Node.js,
                    and MongoDB Atlas for scalable backend development
                    and data management.
                  </p>
                </div>
              </div>

              <div className="sectionDetails" data-cg-para="3">
                <div className="data">
                  <div className="dataRow">
                    <h3 className="company">Infosys Limited</h3>
                    <span>, </span>
                    <h4 className="job-title">Technology Analyst</h4>
                    <span className="date">Jul 2019 - Aug 2021</span>
                  </div>
                  <span className="city-state">Bengaluru, Karnataka</span>
                </div>

                <div className="description">
                  <p>
                    Worked as a Technology Analyst in the Application Management Team,
                    responsible for bug identification, server health monitoring and
                    reporting, production deployments, Jira ticket management, learning
                    and supporting new business rules, and performing application
                    housekeeping activities.
                  </p>
                </div>
              </div>

              <div className="sectionDetails" data-cg-para="4">
                <div className="data">
                  <div className="dataRow">
                    <h3 className="company">
                      Babasaheb Ambedkar Institute of Technology &amp; Management
                    </h3>
                    <span>, </span>
                    <h4 className="job-title">Lecturer</h4>
                    <span className="date">Dec 2016 - Jul 2017</span>
                  </div>
                  <span className="city-state">New Delhi, Delhi</span>
                </div>

                <div className="description">
                  <p>
                    Served as a Lecturer in the Electrical Engineering Department,
                    delivering technical courses and mentoring students.
                  </p>
                </div>
              </div>

              <div className="sectionDetails" data-cg-para="5">
                <div className="data">
                  <div className="dataRow">
                    <h3 className="company">Trump Power Private Limited</h3>
                    <span>, </span>
                    <h4 className="job-title">Graduate Engineer Trainee</h4>
                    <span className="date">Aug 2015 - Oct 2016</span>
                  </div>
                  <span className="city-state">New Delhi, Delhi</span>
                </div>

                <div className="description">
                  <p>
                    Worked as a Graduate Engineer Trainee in the solar energy domain,
                    supporting project execution and technical operations.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="content-section section skills" data-cg-sec="hobbies">
            <article className="hobbies">
              <h2 className="heading">
                <span className="headingIcon">
                  <i className="fa fa-bar-chart" aria-hidden="true"></i>
                </span>
                Hobbies
              </h2>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="sectionDetails skillRounded">
                {hobbies.map((hobby, index) => (
                  <li
                    key={index}
                    className="sectionDetails"
                    data-cg-field="skills"
                  >
                    {hobby}
                  </li>
                ))}
              </ul>
            </article>
          </section>


          <section className="content-section section skills" data-cg-sec="others">
            <article className="others">
              <h2 className="heading">
                <span className="headingIcon">
                  <i className="fa fa-bar-chart" aria-hidden="true"></i>
                </span>
                Others School and College Achievement/Activity
              </h2>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="sectionDetails skillRounded">
                {others.map((other, index) => (
                  <li
                    key={index}
                    className="sectionDetails"
                    data-cg-field="skills"
                  >
                    {other}
                  </li>
                ))}
              </ul>
            </article>
          </section>

        </div>
      </div>
    </>
  )
}

export default App
