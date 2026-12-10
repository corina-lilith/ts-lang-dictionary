import '../App.css';
import { Card, Row, Col } from 'react-bootstrap';
import animals from '../data/animals.json';

function Animals() {
  return (
    <main className="container mt-5">
      <Row>
        {animals.map((animal) => {
          return (
            <Col
              key={animal.english}
              xs={12}
              sm={6}
              md={4}
              lg={4}
              className="mb-4"
            >
              <Card className="h-100">
                <Card.Img variant="top" src={animal.image} />
                <Card.Body>
                  <Card.Title>{animal.english}</Card.Title>
                  <Card.Text>{animal.polish}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </main>
  );
}

export default Animals;