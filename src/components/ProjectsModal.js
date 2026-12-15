import {Badge, Button, Col, Modal, Row} from 'react-bootstrap';
import '../styles/Default.css';
import '../styles/Projects.css';

function ProjectsModal({project, onHide})
{
    if (!project) return null;

    return(
        <Modal show onHide={onHide} size="lg" centered>
            <Modal.Header closeButton closeVariant="white">
                <h3 className="mb-0 w-100 text-center">{project.projectName}</h3>
            </Modal.Header>

            <Modal.Body>
                <Row>
                    <Col lg={5}>
                        <section className="project-preview" style={{backgroundImage: `url(${project.imageURL})`}}></section>
                    </Col>

                    <Col lg={7}>
                        <section>
                            <p className="project-details text-justify">{project.projectDetails}</p>

                            <div className="project-tech">
                                <h6>Technologies</h6>
                                {
                                    project.projectTechnologies.map( (tech, i) => {
                                        return <Badge pill className="me-2 mb-2" key={i}>{tech}</Badge>
                                    })
                                }
                            </div>

                            <div className="project-buttons d-flex flex-wrap justify-content-evenly mt-xs-3">
                                <Button href={project.githubURL} target="_blank" rel="noopener noreferrer" className="main-btn primary-btn mt-3 mt-xs-0">
                                    GitHub Link
                                </Button>

                                <Button href={project.hostURL} target="_blank" rel="noopener noreferrer" className="main-btn primary-btn mt-3 mt-xs-0">
                                    Official Link
                                </Button>
                            </div>
                        </section>
                    </Col>
                </Row>
            </Modal.Body>
        </Modal>
    );
}

export default ProjectsModal;