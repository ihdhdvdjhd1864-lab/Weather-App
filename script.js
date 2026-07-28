let search = document.getElementById("search");
let butWeather = document.getElementById("but-weather");
let newWeather = document.querySelector(".new-weather");
newWeather.innerHTML = "<h2>Loading...</h2>";

butWeather.addEventListener("click", async () => {
  if (search.value.trim() === "") {
    alert("اكتب اسم المدينة");
    return;
  }
  try {
    //  التحقق من محتويات البيانات
    let url = `https://api.weatherapi.com/v1/current.json?key=9a012b7539c8433b9a105211262807&q=${search.value}&lang=ar`;
    let response = await fetch(url);
    // عرض  محتويات البيانات
    let data = await response.json();

    // لو جايه  خطا
    newWeather.innerHTML = `
<div class="weather-card">

  <div class="weather-header">
    <img src="${data.current.condition.icon}" alt="${data.current.condition.text}">
    <h2>${data.location.name}</h2>
    <span>${data.current.condition.text}</span>
  </div>

  <div class="weather-info">

    <div class="info-box">
      <i class="fa-solid fa-temperature-three-quarters"></i>
      <span>درجة الحرارة</span>
      <strong>${data.current.temp_c}°C</strong>
    </div>

    <div class="info-box">
      <i class="fa-solid fa-temperature-half"></i>
      <span>المحسوسة</span>
      <strong>${data.current.feelslike_c}°C</strong>
    </div>

    <div class="info-box">
      <i class="fa-solid fa-droplet"></i>
      <span>الرطوبة</span>
      <strong>${data.current.humidity}%</strong>
    </div>

    <div class="info-box">
      <i class="fa-solid fa-wind"></i>
      <span>سرعة الرياح</span>
      <strong>${data.current.wind_kph} km/h</strong>
    </div>

    <div class="info-box">
      <i class="fa-solid fa-compass"></i>
      <span>اتجاه الرياح</span>
      <strong>${data.current.wind_dir}</strong>
    </div>

    <div class="info-box">
      <i class="fa-solid fa-cloud"></i>
      <span>السحب</span>
      <strong>${data.current.cloud}%</strong>
    </div>

    <div class="info-box">
      <i class="fa-solid fa-eye"></i>
      <span>مدى الرؤية</span>
      <strong>${data.current.vis_km} km</strong>
    </div>

    <div class="info-box">
      <i class="fa-solid fa-gauge-high"></i>
      <span>الضغط الجوي</span>
      <strong>${data.current.pressure_mb} mb</strong>
    </div>

    <div class="info-box">
      <i class="fa-solid fa-sun"></i>
      <span>الأشعة UV</span>
      <strong>${data.current.uv}</strong>
    </div>

    <div class="info-box">
      <i class="fa-solid fa-location-dot"></i>
      <span>الدولة</span>
      <strong>${data.location.country}</strong>
    </div>

    <div class="info-box">
      <i class="fa-regular fa-clock"></i>
      <span>الوقت المحلي</span>
      <strong>${data.location.localtime}</strong>
    </div>

  </div>

</div>
`;
    search.value = "";
  } catch (error) {
    newWeather.innerHTML = "";
    alert("حدث خطأ أثناء الاتصال بالإنترنت");
  }
});
// داس علي enter
search.addEventListener("keyup", (e) => {
  if (e.key == "Enter") {
    butWeather.click();
  }
});
