import { Card, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

type MonthCardProps = {
  month: string;
  season: string;
  image: string;
  link?: string;
};

function MonthCard({ link, month, season, image }: MonthCardProps) {
  const cardContent = (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={image}
      />
      <Card.Body className="card-title">
        <Row>
          <Col>
            <Card.Text>{month}</Card.Text>
          </Col>
          <Col>
            <Card.Text>{season}</Card.Text>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );

  if (link) {
    return (
      <Link to={link} className="word-card-link">
        {cardContent}
      </Link>
    );
  }
  return cardContent
}

export default MonthCard;