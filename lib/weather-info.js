export const getWeatherData = async (lat, lon) => {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.OPEN_WEATHER_MAP_API_KEY}&units=metric`
        );
        const data = await response.json();
        
        if (!response.ok) {
            console.error('Weather API error:', data);
            return null;
        }
        
        return data?.weather?.[0] || null;
    } catch (e) {
        console.error('getWeatherData error:', e?.message || String(e));
        return null;
    }
};

export const getTemperatureData = async (lat, lon) => {
    console.log('getTemperatureData:', lat, lon);
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.OPEN_WEATHER_MAP_API_KEY}&units=metric`
        );
        const data = await response.json();
        
        if (!response.ok) {
            console.error('Temperature API error:', data);
            return null;
        }
        
        return data?.main || null;
    } catch (e) {
        console.error('getTemperatureData error:', e?.message || String(e));
        return null;
    }
};

export const getWindData = async (lat, lon) => {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.OPEN_WEATHER_MAP_API_KEY}&units=metric`
        );
        const data = await response.json();
        
        if (!response.ok) {
            console.error('Wind API error:', data);
            return null;
        }
        
        return data?.wind || null;
    } catch (e) {
        console.error('getWindData error:', e?.message || String(e));
        return null;
    }
};

export const getAQIData = async (lat, lon) => {
    try {
        const response = await fetch(
            `http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${process.env.OPEN_WEATHER_MAP_API_KEY}`
        );
        const data = await response.json();
        
        if (!response.ok) {
            console.error('AQI API error:', data);
            return null;
        }
        
        return data?.list?.[0] || null;
    } catch (e) {
        console.error('getAQIData error:', e?.message || String(e));
        return null;
    }
};
