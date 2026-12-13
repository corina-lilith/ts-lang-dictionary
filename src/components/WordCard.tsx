import { Card } from 'react-bootstrap';

type WordCardProps = {
  english: string;
  polish: string;
  image: string;
};

function WordCard({ english, polish, image }: WordCardProps) {
  return (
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
}

export default WordCard;