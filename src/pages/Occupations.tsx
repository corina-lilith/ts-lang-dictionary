import '../App.css';
import { Card, Row, Col } from 'react-bootstrap';
import occupations from '../data/occupations.json';

function Occupations() {
  return (
    <main className="container mt-5">
      <Row>
        {occupations.map((occupation) => {
          return (
            <Col
              key={occupation.english}
              xs={12}
              sm={6}
              md={4}
              lg={4}
              className="mb-4"
            >
              <Card className="h-100 center-text">
                <Card.Img variant="top" src={occupation.image} />
                <Card.Body>
                  <Card.Title>{occupation.english}</Card.Title>
                  <Row>
                    <Col>
                      <Card.Text>{occupation.MPolish}</Card.Text>
                    </Col>
                    <Col>
                      <Card.Text>{occupation.FPolish}</Card.Text>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </main>
  )
}

export default Occupations;