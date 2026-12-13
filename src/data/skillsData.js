import { faCode, faDesktop, faDatabase, faGears, faChartLine, faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons';

let SkillsData = [
    {
        groupName: "Languages",
        groupIcon: faCode,
        skills: ["JavaScript", "Java", "Python", "SQL"]
    },
    {
        groupName: "Frontend",
        groupIcon: faDesktop,
        skills: ["React", "HTML", "CSS", "Bootstrap", "Responsive Design"]
    },
    {
        groupName: "Backend & Databases",
        groupIcon: faDatabase,
        skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose"]
    },
    {
        groupName: "DevOps & Testing",
        groupIcon: faGears,
        skills: ["Docker", "Podman", "Unit Testing", "Locust"]
    },
    {
        groupName: "Data & AI",
        groupIcon: faChartLine,
        skills: ["Google BigQuery", "Looker Studio", "R", "Gemini API"]
    },
    {
        groupName: "Tools",
        groupIcon: faScrewdriverWrench,
        skills: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Postman"]
    }
]

// let SkillsData = [
//     {skillName: "HTML", skillValue: 95},
//     {skillName: "CSS", skillValue: 90},
//     {skillName: "Bootstrap", skillValue: 95},
//     {skillName: "JavaScript", skillValue: 85},
//     {skillName: "ES6", skillValue: 85},
//     {skillName: "ReactJS", skillValue: 80},
//     {skillName: "React Bootstrap", skillValue: 90},
//     {skillName: "WordPress", skillValue: 90}
// ];

export default SkillsData;