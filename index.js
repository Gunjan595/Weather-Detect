const button = document.querySelector(".click");
button.addEventListener("click", searchcity);
async function searchcity() {
  const city = document.getElementById("city").value.trim();
  if (city === "") {
    alert("Please enter a city name");
    return;
  }
  const apiKey = "c1e24415f030ab7a77bd5b558153fb81"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.cod !== 200) {
      alert("City not found");
      return;
    }
    const temp = data.main.temp;
    const weather = data.weather[0].description;
    const cityName = data.name;
    const country = data.sys.country;
    const icon = data.weather[0].icon;
    document.querySelector(".card .city").innerHTML =
      `${cityName} <span class="badge">${country}</span>`;
    document.querySelector(".card .temp").innerText =
      `${temp} °C`;
    document.querySelector(".card .state").innerText =
      weather;
    document.querySelector(".card .icon").innerHTML =
      `<img src="https://openweathermap.org/img/wn/${icon}@2x.png">`;
  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
}