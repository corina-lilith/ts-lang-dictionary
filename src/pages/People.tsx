import '../App.css';
import people from '../data/people.json';
import WordCard from '../components/WordCard';
import WordGrid from '../components/WordGrid';

function People() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {people.map((people) => {
          return (
            <WordCard
              key={people.english}
              english={people.english}
              polish={people.polish}
              image={people.image}

            />
          );
        })}
      </WordGrid>
    </main>
  )
}

export default People;