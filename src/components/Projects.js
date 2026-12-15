import React, {useState} from 'react';
import '../styles/Default.css';
import '../styles/Projects.css';
import { Badge, Button, Card, Col, Container, Row } from 'react-bootstrap';
import ProjectsModal from './ProjectsModal';
import ProjectsData from '../data/projectsData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
// import ProjectsCard from './ProjectsCard';


function Projects()
{
    const [selectedProject, setSelectedProject] = useState(null);

    const featuredProject = ProjectsData.find((project) => project.featured);

    const otherProjects = ProjectsData.filter((project) => !project.featured);

    return(
        <section className="projects" id="projects">
            <Container className="py-5">

                <Row className="py-3 mt-5 section-head text-center">
                    <Col>
                        <h2>My Projects</h2>
                        <h5>What I Have Built?</h5>
                    </Col>
                </Row>

                <Card className="featured-card my-4">
                    <Card.Header>{featuredProject.projectName}</Card.Header>

                    <Card.Body>
                        <Row>
                            <Col lg={4}>
                                <Card.Img src={featuredProject.imageURL} alt={`${featuredProject.projectName} screenshot`} className="featured-img" />
                                {/* <section className="project-preview" style={{backgroundImage: `url(${featuredProject.imageURL})`}}></section> */}
                            </Col>

                            <Col lg={8}>
                                <Badge bg="info">MSc Final Year Project</Badge>

                                <Card.Text className="text-justify">{featuredProject.projectDetails}</Card.Text>

                                <Card.Text>
                                    <ul>
                                        {featuredProject.projectHighlights.map( (highlight, i) => <li key={i}>{highlight}</li>)}
                                    </ul>
                                </Card.Text>

                                <div className="project-tech">
                                <h6>Technologies</h6>
                                    {featuredProject.projectTechnologies.map( (tech, i) => <Badge pill className="me-2 mb-2" key={i}>{tech}</Badge>)}
                                </div>

                                <div className="project-buttons d-flex flex-wrap justify-content-evenly mt-xs-3">
                                    <Button href={featuredProject.githubURL} target="_blank" rel="noopener noreferrer" className="main-btn primary-btn mt-3 mt-xs-0">
                                        GitHub Link
                                    </Button>
                                </div>
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>

                <h4 className="text-center mt-5">Earlier Projects</h4>

                <Row className="g-4 pt-4 pb-4 justify-content-center">
                    {
                        otherProjects.map( (project, i) => {
                            return(
                                <Col md={6} lg={4} key={i}>
                                    <Card className="project-card h-100" onClick={() => setSelectedProject(project)}>
                                        <Card.Img variant="top" src={project.imageURL} alt={`${project.projectName} screenshot`} />

                                        <Card.ImgOverlay>
                                            <h6>View Details</h6>
                                            <FontAwesomeIcon icon={faPlus} />
                                        </Card.ImgOverlay>

                                        <Card.Body className="text-center">
                                            <Card.Title>{project.projectName}</Card.Title>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            );
                        })
                    }
                </Row>

            </Container>

            <ProjectsModal project={selectedProject} onHide={() => setSelectedProject(null)} />
        </section>
    );
}

export default Projects;