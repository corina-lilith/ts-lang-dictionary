import WordCard from '../../components/WordCard';
import WordGrid from '../../components/WordGrid';

type FoodWord = {
  english: string;
  polish: string;
  image: string;
}

type FoodVocabPageProps = {
  foods: FoodWord[];
}

function FoodVocab({ foods }: FoodVocabPageProps) {
  return (
    <WordGrid>
      {foods.map((food) => {
        return (
          <WordCard
            key={food.english}
            english={food.english}
            polish={food.polish}
            image={food.image}

          />
        )
      })}

    </WordGrid>
  )
}

export default FoodVocab;