import './App.css';
import { IoSearchOutline } from "react-icons/io5";
import WeatherDetails from './WeatherDetails';
import imageIcon from './data.js';
import { useEffect, useState } from 'react';

const App = () => {

  const API_KEY = '759061fbaee6b0ebe72127492b9615b4';

  // weather details
  const [text, setText] = useState('Theni');

  const [iconCode, setIconCode] = useState('');

  const [city, setCity] = useState('');

  const [country, setCountry] = useState('IN');

  const [temp, setTemp] = useState(0);

  const [lat, setLat] = useState(0);

  const [lon, setLon] = useState(0);

  const [humidityValue, setHumidityValue] = useState(0);

  const [windValue, setWindValue] = useState(0);

  // error details
  const [cityNotFound, setCityNotfound] = useState(false);

  const [loading, setLoading] = useState(false);

  // search fuction
  const search = async () => {
    setLoading(true);
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${API_KEY}&units=Metric`;

    try {
      let res = await fetch(url);
      let data = await res.json();

      if (data.cod === '404') {
        console.error("City Not Found");
        setCityNotfound(true);
        setLoading(false);
        return;
      }

      setHumidityValue(data.main.humidity);
      setWindValue(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLon(data.coord.lon);

      const weatherIconCode = data.weather[0].icon;
      setIconCode(weatherIconCode);
      setCityNotfound(false);

    } catch (error) {
      console.error("Error in loading Weather API", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCity = (e) => {
    setText(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      search();
    }
  };

  useEffect(() => {
    search();
  }, []);

  return (
    <section className='w-full h-screen flex justify-center items-center bg-gray-900 p-3'>
      <div className='w-full md:w-[50%] bg-white rounded-xl p-3'>
        {/* input value */}
        <div className='border-2 border-gray-300 rounded-xl overflow-hidden p-3 flex gap-3 items-center'>
          <input type='text' placeholder='Search the city'
            className='w-full outline-none h-full flex-1'
            onChange={(e) => handleCity(e)} value={text} onKeyDown={handleKeyDown} />
          <div className='text-xl cursor-pointer flex justify-center items-center'
            onClick={() => search()}>
            <IoSearchOutline />
          </div>
        </div>

        {/* loading and error components */}

        {loading && <p className='text-xl text-center mt-3 text-gray-700'>Please wait while loading...</p>}
        {cityNotFound && <p className='text-xl text-center mt-3 text-gray-700'>City Not Found</p>}

        {/* weather details */}
        {!loading && !cityNotFound &&
          <WeatherDetails icon={imageIcon} iconCode={iconCode} temp={temp} country={country} city={city} lat={lat} lon={lon} humidityValue={humidityValue} windValue={windValue} />}

        <p className='mt-5 text-center text-sm font-semibold text-gray-700'>Mentored by <a className='text-amber-700 cursor-pointer' href='https://youtu.be/u2U0gTRZKaQ?si=2Xr4s1KdRiR84sz6'>Tutor Joes</a></p>
      </div>
    </section>
  );
};

export default App;