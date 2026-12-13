import '../App.css';
import { Row, Col } from 'react-bootstrap';
import colours from '../data/colours.json';
import WordCard from '../components/WordCard';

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
              lg={4}
              className="mb-4"
            >
              <WordCard
                english={colour.english}
                polish={colour.polish}
                image={colour.image}
              />
            </Col>
          );
        })}
      </Row>
    </main>
  );
}

export default Home;
