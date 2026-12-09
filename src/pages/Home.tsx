
import '../App.css';
import { Card, Row, Col } from 'react-bootstrap';
import colours from '../data/colours.json';

function Home() {
  return (
    <main className="container mt-5">

      <Row>
        {colours.map((colour) => {
          return (
            <Col
              key={colour.english}
              xs={12}
              sm={6}
              md={4}
              lg={3}
              className="mb-4"
            >
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={colour.image}
                />

                <Card.Body>
                  <Card.Title>{colour.english}</Card.Title>
                  <Card.Text>{colour.polish}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

    </main>
  );
}

export default Home;
