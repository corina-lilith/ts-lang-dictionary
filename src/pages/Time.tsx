import '../App.css';
import { Card, Row, Col } from 'react-bootstrap';
import time from '../data/timeHome.json';

function Time() {
  return (
    <main className="container mt-5">
      <Row>
        {time.map((time) => {
          return (
            <Col
              key={time.english}
              xs={12}
              sm={6}
              md={4}
              lg={4}
              className="mb-4"
            >
              <Card className="h-100 center-text">
                <Card.Img variant="top" src={time.image} />
                <Card.Body>
                  <Card.Text>{time.english}</Card.Text>
                  <Card.Text>{time.polish}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </main>
  )

}

export default Time;