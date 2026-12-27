import '../App.css';
import transport from '../data/transport.json';
import WordCard from '../components/WordCard';
import WordGrid from '../components/WordGrid';


function Transport() {
  return (
    <main className="container mt-5">
      <WordGrid>
        {transport.map((transport) => {
          return (
            <WordCard
              key={transport.english}
              english={transport.english}
              polish={transport.polish}
              image={transport.image}
            />
          );
        })}
      </WordGrid>
    </main>
  )

}

export default Transport;