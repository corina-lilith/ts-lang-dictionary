import { Card, Row, Col } from 'react-bootstrap';

type GenderedWordCardProps = {
  english: string;
  Mpolish: string;
  Fpolish: string;
  image: string;
  link?: string;
}

function GenderedWordCard({ english, Mpolish, Fpolish, image }: GenderedWordCardProps) {
  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={image}
      />
      <Card.Body className="text-center">
        <Card.Title>{english}</Card.Title>
        <Row>
          <Col>
            <Card.Text>{Mpolish}</Card.Text>
          </Col>
          <Col>
            <Card.Text>{Fpolish}</Card.Text>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}

export default GenderedWordCard;