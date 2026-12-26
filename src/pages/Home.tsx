import '../App.css';
import home from '../data/home.json';
import WordCard from '../components/WordCard';
import WordGrid from '../components/WordGrid';

function HomePage() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {home.map((home) => {
          return (
            <WordCard
              key={home.english}
              english={home.english}
              polish={home.polish}
              image={home.image}
              link={home.link}
            />
          );
        })}
      </WordGrid>
    </main>
  );
}

export default HomePage