import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

type WordCardProps = {
  english: string;
  polish: string;
  image: string;
  link?: string;
};

function WordCard({ link, english, polish, image }: WordCardProps) {
  const cardContent = (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={image}
      />
      <Card.Body>
        <Card.Title>{english}</Card.Title>
        <Card.Text>{polish}</Card.Text>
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

export default WordCard;