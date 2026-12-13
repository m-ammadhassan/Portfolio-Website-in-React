import React from 'react';
import { Button, Col, Container, Image, Row } from 'react-bootstrap';
import '../styles/About.css';
import '../styles/Default.css';
import MyImage from '../assets/images/profile-pic.png';
import MuhammadAmmadHassanResume from '../assets/docs/Muhammad Ammad Hassan Resume.pdf';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faGraduationCap, faLaptopCode, faCircleCheck } from '@fortawesome/free-solid-svg-icons';

function About()
{
    return(
        <section className="about" id="about">
            <Container className="py-5">

                <Row className="py-3 mt-5 section-head text-center">
                    <Col>
                        <h2>About ME</h2>
                        <h5>Who I Am?</h5>
                    </Col>
                </Row>

                <Row className="py-4 align-items-center">
                    <Col sm={8} lg={6} className="about-image mx-auto mx-lg-0 text-center">
                        <Image src={MyImage} width={300} fluid/>
                    </Col>

                    <Col lg={6} className="px-4 about-content mt-4 mt-lg-0">
                        <p className="mb-0" style={{textAlign: "justify"}}>
                            I'm Muhammad Ammad Hassan, a software engineer based in London. 
                            I recently completed my MSc in Software Engineering with a Distinction at the University of Hertfordshire, 
                            after earning my BS in Software Engineering from The University of Faisalabad.
                        </p>
                        <q className="text-center d-block my-4">
                            <em>
                                I enjoy turning ideas into working software, and I'm always learning something new.
                            </em>
                        </q>

                        <p className="mb-0" style={{textAlign: "justify"}}>
                            I build full-stack web apps with React, Node.js, Express and MongoDB. 
                            For my Master's project, I compared the performance of MongoDB and Mongoose across Native, Docker and Podman setups, 
                            which taught me a lot about testing, containers and making apps faster. 
                            I've also worked as a junior business intelligence analyst, building dashboards with BigQuery and Looker Studio, 
                            so I'm comfortable working with data too.
                        </p>

                        <p className="mt-4" style={{textAlign: "justify"}}>
                            I'm now looking for a <strong>graduate software engineering</strong> role where I can contribute to a team, 
                            learn from experienced engineers and keep growing. I'm happy to relocate anywhere in the UK.
                        </p>

                        <Button className="main-btn primary-btn d-block mt-3 mx-auto mx-lg-0" href={MuhammadAmmadHassanResume} as="a" download={MuhammadAmmadHassanResume}>Download CV</Button>
                    </Col>
                </Row>

                <Row className="text-center mt-4">
                    <Col xs={6} md={3}><FontAwesomeIcon icon={faLocationDot} size="2x" /><h2>Location</h2></Col>
                    <Col xs={6} md={3}><FontAwesomeIcon icon={faGraduationCap} size="2x" /><h2>Education</h2></Col>
                    <Col xs={6} md={3}><FontAwesomeIcon icon={faLaptopCode} size="2x" /><h2>Focus</h2></Col>
                    <Col xs={6} md={3}><FontAwesomeIcon icon={faCircleCheck} size="2x" /><h2>Availability</h2></Col>

                    <hr />

                    <Col xs={6} md={3}><p>London, UK</p></Col>
                    <Col xs={6} md={3}><p>MSc (Distinction)</p></Col>
                    <Col xs={6} md={3}><p>Software Engineering</p></Col>
                    <Col xs={6} md={3}><p>Immediately</p></Col>
                </Row>
            </Container>
        </section>
    );
}

export default About;