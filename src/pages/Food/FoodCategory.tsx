import { useParams } from "react-router-dom";
import Bread from '../../data/food/bread.json';
import Dairy from '../../data/food/dairy.json';
import Frozen from '../../data/food/frozen.json';
import FruitVeg from '../../data/food/fruitveg.json';
import Grains from '../../data/food/grains.json';
import HerbSpice from '../../data/food/herbspice.json';
import Meat from '../../data/food/meat.json';
import Seafood from '../../data/food/seafood.json';
import Sweets from '../../data/food/sweets.json';
import FoodVocab from '../../components/FoodVocab';

const foods = {
  bread: Bread,
  dairy: Dairy,
  frozen: Frozen,
  fruitveg: FruitVeg,
  grains: Grains,
  herbSpice: HerbSpice,
  seafood: Seafood,
  meat: Meat,
  sweets: Sweets
}

type Foods = typeof foods;
type FoodCategoryKey = keyof Foods;

function isFoodCategoryKey(category: string): category is FoodCategoryKey {
  return Object.prototype.hasOwnProperty.call(foods, category)
}


function FoodCategory() {
  const { category } = useParams();

  if (!category || !isFoodCategoryKey(category)) {
    return <h1>No category found</h1>
  }

  const selectedFood = foods[category];

  return <FoodVocab foods={selectedFood} />

}

export default FoodCategory;