import React from 'react';
import '../styles/Default.css';
import '../styles/Journey.css';
import { Card, Col, Row } from 'react-bootstrap';

function JourneyCard({journeyDetails})
{
    return(
        <Card className="journey-card mb-3">
            <Card.Body>
                <Row>
                    <Col lg={9}>
                        <Card.Title className="mb-2">{journeyDetails.title}</Card.Title>
                        <Card.Subtitle className="text-muted">{journeyDetails.place}</Card.Subtitle>

                        {
                        (journeyDetails.details) ? 
                            <Card.Text className="mt-3">
                                <ul>
                                    {
                                        journeyDetails.details.map( (point, i) => <li key={i}>{point}</li>)
                                    }
                                </ul>
                            </Card.Text> 
                            : 
                            null
                        }

                        {
                            (journeyDetails.grades) ? <Card.Text><em>{journeyDetails.grades}</em></Card.Text> : null
                        }
                    </Col>

                    <Col lg={3} className="d-flex justify-content-center align-items-center">
                        <Card.Text>{journeyDetails.dates}</Card.Text>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
}

export default JourneyCard;