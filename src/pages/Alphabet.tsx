import '../App.css';
import alphabet from '../data/alphabet.json';
import Table from 'react-bootstrap/Table';


function Alphabet() {
  return (
    <Table responsive>
      <thead>
        <tr>
          <th>Letter</th>
          <th>Pronunciation tips</th>
        </tr>
      </thead>
      <tbody>
        {alphabet.map((item) => (
          <tr key={item.letter}>
            <td>{item.letter}</td>
            <td>{item.tips}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )

}



export default Alphabet;