import HAYTravels from '../assets/images/portfolio/hay-travels.png';
import HostelsUnited from '../assets/images/portfolio/hostels-united.png';
import MyPortfolio from '../assets/images/portfolio/my-portfolio.png';
import MongodbvsMongoose from '../assets/images/portfolio/mongodb-vs-mongoose.png';

let ProjectsData = [
    {
        id: 1,
        featured: true,
        projectName: "MongoDB vs Mongoose: Performance Across Native, Docker and Podman",
        projectDetails: "I built two near-identical MERN apps, one using MongoDB's native driver and one using Mongoose, deployed both on Native, Docker and Podman, and tested how fast and efficient each setup was.",
        projectHighlights: ["Load-tested with Locust (10 to 500 users)","Tracked CPU and memory, then analysed results in Python", "Found the native driver was generally faster, and Docker used far less memory than Podman"],
        projectTechnologies: ["Node.js", "Express", "React", "MongoDB", "Mongoose", "Docker", "Podman", "Python", "Locust", "Gemini API"],
        imageURL: MongodbvsMongoose,
        githubURL: "https://github.com/m-ammadhassan/",
        hostURL: ""
    },

    {
        id: 2,
        featured: false,
        projectName: "HAY Travels",
        projectDetails: "A capstone project I built while learning web development. It is a website for a made-up bus company, where users can search routes by city and date, view schedules and book tickets. I designed and built all the pages myself, focusing on a clean layout that works well on both laptops and phones.",
        projectTechnologies: ["HTML", "CSS", "JavaScript"],
        imageURL: HAYTravels,
        githubURL: "https://github.com/m-ammadhassan/bus-travelling-website",
        hostURL: "https://hay-travels.web.app/"
    },

    {
        id: 3,
        featured: false,
        projectName: "Hostels United",
        projectDetails: "A capstone project I built while learning web development. It is a website for a made-up hostel booking service, where users can search for hostels by area and room type and view details for each one. It helped me practise building responsive layouts with Bootstrap and adding interactive features with JavaScript.",
        projectTechnologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        imageURL: HostelsUnited,
        githubURL: "https://github.com/m-ammadhassan/Hostels-United",
        hostURL: "https://hostels-united.web.app/"
    },

    // {
    //     id: 4,
    //     featured: false,
    //     projectName: "My Portfolio",
    //     projectDetails: "Currently I am a front-end developer and my goal is to become MERN stack developer. I created my portfolio website which contains all my details. Other people can see about me, my skills, projects I have done and can also send me a message. I will use this website for professional development to get hired in a best software company and also to get freelancing projects. I will always update it gradually.",
    //     projectTechnologies: ["HTML", "CSS", "JavaScript", "ReactJS", "Bootstrap"],
    //     imageURL: MyPortfolio,
    //     githubURL: "https://github.com/m-ammadhassan/Portfolio-Website-in-React",
    //     hostURL: "https://ammad-hassan.web.app/"
    // }
];

export default ProjectsData;