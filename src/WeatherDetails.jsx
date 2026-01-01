const WeatherDetails = ({ icon, iconCode, temp, city, country, lat, lon, humidityValue, windValue }) => {

    const { clearIcon, cloudIcon, drizzleIcon, rainIcon, snowIcon, humidityIcon, windIcon } = icon;

    const weatherIconMap = {
        "01d": clearIcon,
        "01n": clearIcon,
        "02d": cloudIcon,
        "02n": cloudIcon,
        "03d": drizzleIcon,
        "03n": drizzleIcon,
        "04d": drizzleIcon,
        "04n": drizzleIcon,
        "09d": rainIcon,
        "09n": rainIcon,
        "10d": rainIcon,
        "10n": rainIcon,
        "13d": snowIcon,
        "13n": snowIcon,
    };

    return (
        <div className='flex flex-col gap-5 justify-center items-center'>
            <div className='w-55 h-28 flex justify-center items-center mt-3'>
                <img src={weatherIconMap[iconCode] || icon.clearIcon} alt='Image Icon' />
            </div>

            <p className='text-amber-600 text-xl uppercase font-bold'>{temp} °C</p>

            <h2 className='text-blue-700 text-2xl uppercase font-semibold'>{city}</h2>

            <p className='text-xl text-gray-600 uppercase font-semibold'>{country}</p>

            <div className='flex justify-between items-center gap-3'>
                <p className='font-semibold'>Latitude <span className='text-gray-700'>{lat}</span></p>
                <p className='font-semibold'>Longtitude <span className='text-gray-700'>{lon}</span></p>
            </div>

            <div className='flex justify-between items-center gap-3'>
                <div className='space-y-3 flex items-center flex-col'>
                    <div className='w-20 h-14 flex justify-center bg-gray-400 rounded-xl p-2'>
                        <img src={humidityIcon} alt='Humidity icon' />
                    </div>

                    <p className='text-gray-700 font-semibold'>{humidityValue} %</p>
                </div>

                <div className='space-y-3 flex items-center flex-col'>
                    <div className='w-20 h-14 flex justify-center bg-gray-400 rounded-xl p-2'>
                        <img src={windIcon} alt='Wind icon' />
                    </div>

                    <p className='text-gray-700 font-semibold'>{windValue} Km/h</p>
                </div>
            </div>
        </div>
    );
};

export default WeatherDetails;