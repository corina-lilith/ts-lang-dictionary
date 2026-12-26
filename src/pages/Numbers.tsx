import '../App.css';
import numbers from '../data/numbers.json';
import NumberCard from "../components/NumberCard";
import WordGrid from "../components/WordGrid";
import '../App.css';



function Numbers() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {numbers.map((number) => (
          <NumberCard
            key={number.image}
            numeral={number.numeral}
            age={number.age}
            money={number.money}
            image={number.image}
          />
        ))}
      </WordGrid>
    </main>
  )
}

export default Numbers;