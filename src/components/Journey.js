import React from 'react';
import '../styles/Default.css';
import '../styles/Journey.css';
import { Col, Container, Row, Tab, Tabs } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {RelevantExperienceData, AdditionalExperienceData, EducationData, CertificatesData} from '../data/journeyData';
import JourneyCard from './JourneyCard';

function Journey()
{
    return(
        <section className="journey" id="journey">
            <Container className="py-5">

                <Row className="py-3 mt-5 section-head text-center">
                    <Col>
                        <h2>My Journey</h2>
                        <h5>How Did I Get Here?</h5>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Tabs defaultActiveKey="relevant-experience" className="mb-4">
                            <Tab eventKey="relevant-experience" title="Relevant Experience">
                                {
                                    RelevantExperienceData.map( (journey, i) => <JourneyCard journeyDetails={journey} key={i} />)
                                }
                            </Tab>

                            <Tab eventKey="additional-experience" title="Additional Experience">
                                {
                                    AdditionalExperienceData.map( (journey, i) => <JourneyCard journeyDetails={journey} key={i} />)
                                }
                            </Tab>

                            <Tab eventKey="education" title="Education">
                                {
                                    EducationData.map( (journey, i) => <JourneyCard journeyDetails={journey} key={i} />)
                                }
                            </Tab>

                            <Tab eventKey="certificates" title="Certificates">
                                {
                                    CertificatesData.map( (journey, i) => <JourneyCard journeyDetails={journey} key={i} />)
                                }
                            </Tab>
                        </Tabs>
                    </Col>
                </Row>

            </Container>
        </section>
    );
}

export default Journey;