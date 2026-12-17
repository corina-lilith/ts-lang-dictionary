import '../App.css';
import occupations from '../data/occupations.json';
import GenderedWordCard from '../components/GenderedWordCard';
import WordGrid from '../components/WordGrid';

function Occupations() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {occupations.map((occupation) => {
          return (
            <GenderedWordCard
              key={occupation.english}
              english={occupation.english}
              Mpolish={occupation.Mpolish}
              Fpolish={occupation.Fpolish}
              image={occupation.image}
            />
          );
        })}
      </WordGrid>
    </main>
  )
}

export default Occupations;