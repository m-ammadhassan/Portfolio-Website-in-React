import React, {useContext} from 'react';
import '../styles/Default.css';
import '../styles/Skills.css';
import { Card, Col, Container, Row } from 'react-bootstrap';
import SkillsContext from '../contexts/skillsContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function Skills()
{
    let skillsList = useContext(SkillsContext);

    return(
        <section className="skills" id="skills">
            <Container className="py-5">

                <Row className="py-3 mt-5 section-head text-center">
                    <Col>
                        <h2>My Skills</h2>
                        <h5>What I Know?</h5>
                    </Col>
                </Row>

                <Row className="pt-4 pb-5">
                {
                    skillsList.map( (group, i) => {
                        return(
                        <Col lg={4} md={6} className="mt-4 mt-lg-5 px-4" key={i}>
                            <Card className="skills-card h-100">
                                <Card.Body className="text-center">
                                    <Card.Title>
                                        <FontAwesomeIcon icon={group.groupIcon} size="2x" className="mb-2" /> <br/>
                                        <span>{group.groupName}</span>
                                    </Card.Title>

                                    <Card.Text>
                                        {group.skills.join(", ")}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        );
                    } )
                }
                </Row>
            </Container>
        </section>
    );
}

export default Skills;