import { Card, Table } from 'react-bootstrap';

type NumberCardProps = {
  numeral: string;
  age: string;
  money: string;
  image: string;
};

function NumberCard({ numeral, age, money, image }: NumberCardProps) {

  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={image}
      />

      <Card.Body>
        <Table responsive>
          <tbody>
            <tr>
              <th>Number</th>
              <td>{numeral}</td>
            </tr>
            <tr>
              <th>Age</th>
              <td>{age}</td>
            </tr>
            <tr>
              <th>Money</th>
              <td>{money}</td>
            </tr>
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}

export default NumberCard;