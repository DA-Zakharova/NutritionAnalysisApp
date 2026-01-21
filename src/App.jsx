import { useState } from 'react';
import './App.css';
import { Loader } from './Loader';
import { LoaderPage } from './LoaderPage';
import image from './image.jpg';

function App() {
  
  const APP_KEY = 'jZWw0FBvyve6QHVon0bpCdamU84odRxA7CyfoW4L';
  const APP_URL = 'https://api.api-ninjas.com/v1/nutrition';

  const[mySearch, setMySearch] = useState("");
  const[nutritionData, setNutritionData] = useState([]);
  const[loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);

    const response = await fetch(`${APP_URL}?query=${encodeURIComponent(mySearch)}`, {
      method: "GET",
      headers: {
        'X-Api-Key': APP_KEY,
      }
    });

    const data = await response.json();

    if (data.length === 0) {
      alert("Ingredients entered incorrectly");
      setLoading(false);
      return;
    }

    if (data.error) {
      alert("⚠️ Nutrition API is temporarily unavailable for free users.\nThis is not an error of the application.");
      setLoading(false);
      return;
    }

    setNutritionData(data);
    setLoading(false);
  }

  const finalSearch = (e) => {
    e.preventDefault();
    fetchData();
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className='title'>Nutrition Analysis</h1>
      </div>

      <div className="container">
      <form className='form' onSubmit={finalSearch}>
        <input className='input' placeholder='search...' onChange={(e) => setMySearch(e.target.value)} value={mySearch}></input>
        <button className='btn' type='submit'>analyze</button>
      </form>

      {loading && <LoaderPage/>}
      {nutritionData.length > 0 &&
        nutritionData.map((item) => (
          <div key={item.name}>
            <h2>{item.name}</h2>
            <p>Calories: {item.calories}</p>
            <p>Proteins: {item.protein_g}</p>
            <p>Fats: {item.fat_total_g} grams</p>
            <p>Carbohydrates: {item.carbohydrates_total_g} grams</p>
          </div>
        ))
      }
      </div>

      <div className='container'>
      <p className="note">
        ⚠️ This app uses a free public Nutrition API.<br></br>
        Some fields like calories and proteins are available only for premium API subscribers.<br></br>
        The project demonstrates API integration and data handling logic.
      </p>
      </div>

    </div>
  )
}

export default App
