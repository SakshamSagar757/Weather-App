
const submitBtn = document.getElementById('submitBtn');
const cityName = document.getElementById('cityName');
const city_name = document.getElementById('city_name');
const temp_status = document.getElementById('temp_status');
const temp_val = document.getElementById('temp_val');

const getInfo = async (event) => {
    event.preventDefault();
    let cityVal = cityName.value;

    if (cityVal === "") {
        city_name.innerText = 'Please write the city name before search';
        alert("Please write the city name before search");
    } else {
        try {
            let url = `/weatherapi?city=${cityVal}`;
            const response = await fetch(url);
            const data = await response.json();

            if (data.error) {
                city_name.innerText = data.error;
                temp_val.innerText = '';
                temp_status.src = 'images/error.png';
                return;
            }

            city_name.innerText = `${data.name}, ${data.country}`;
            temp_val.innerText = data.temp;

            const condition = data.condition.toLowerCase();
            if (condition.includes("sun")) {
                temp_status.src = "images/sunny.png";
            } else if (condition.includes("cloud")) {
                temp_status.src = "images/cloudy.png";
            } else if (condition.includes("rain")) {
                temp_status.src = "images/rainy.png";
            } else if (condition.includes("wind")) {
                temp_status.src = "images/windy.png";
            } else {
                temp_status.src = "images/fav.png";
            }

        } catch (err) {
            city_name.innerText = "Unable to fetch data. Try again later.";
            temp_val.innerText = '';
            temp_status.src = 'images/error.png';
        }
    }
};

submitBtn.addEventListener("click", getInfo);
