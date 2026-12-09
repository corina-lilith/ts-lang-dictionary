import '../App.css'
import { Card } from 'react-bootstrap';
import colours from '../data/colours.json';



function App() {
  return (
    <main className="container mt-5">
      {colours.map((colour) => {
        return (
          <Card
            key={colour.english}
            style={{ width: '18rem' }}
          >
            <Card.Img variant="top" src={colour.image} />
            <Card.Body>
              <Card.Title>{colour.english}</Card.Title>
              <Card.Text>{colour.polish}</Card.Text>
            </Card.Body>
          </Card>
        )
      })}
    </main>
  )
}

export default App