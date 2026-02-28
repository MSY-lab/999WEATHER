let currentCountry = "KR";
let city = "Busan";
let lat = 35.1796; 
let lon = 129.0756;
const apiKey = "9adbb823b8ad80b1fd4fba1b5ef23f6a";

const greeting = document.getElementById("greeting");
const krBtn = document.getElementById("krBtn");
const jpBtn = document.getElementById("jpBtn");
const timeDisplay = document.getElementById("timeDisplay");

/* 배경 글리터 */
const bgLayer = document.createElement("div");
bgLayer.className = "background-layer";
document.body.appendChild(bgLayer);

function spawnBackgroundGlitter(count){
  for(let i=0;i<count;i++){
    const glitter = document.createElement("div");
    glitter.className="glitter";
    glitter.style.top = Math.random()*window.innerHeight+"px";
    glitter.style.left = Math.random()*window.innerWidth+"px";
    bgLayer.appendChild(glitter);
    setTimeout(()=>glitter.remove(),4000+Math.random()*3000);
  }
}
setInterval(()=>spawnBackgroundGlitter(6),300);

/* 인사말 */
function updateGreeting(){
  const hour = new Date().getHours();
  if(currentCountry==="KR") greeting.textContent="안녕하세요";
  else if(hour<12) greeting.textContent="おはようございます";
  else if(hour<18) greeting.textContent="こんにちは";
  else greeting.textContent="こんばんは";

  greeting.classList.remove("smoke");
  void greeting.offsetWidth;
  greeting.classList.add("smoke");
}

/* 날씨 + AQI 아이콘 */
async function fetchWeather(){
  try{
    if(currentCountry==="KR"){ lat=35.1796; lon=129.0756; city="Busan"; }
    else{ lat=34.2667; lon=129.3244; city="Tsushima"; }

    const weatherUrl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();
    if(weatherData.cod!==200) return console.log("날씨 오류:",weatherData);

    const temp = weatherData.main.temp;
    const weather = weatherData.weather[0].main;

    const airUrl=`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
    const airRes = await fetch(airUrl);
    const airData = await airRes.json();
    const pm25 = airData.list[0].components.pm2_5;

    let aqi=0;
    if(pm25<=24){ aqi=1; } else if(pm25<=39){ aqi=2; } else if(pm25<=54){ aqi=3; } else{ aqi=4; }

    let icon="";
    switch(aqi){
      case 1: icon="😀"; break;
      case 2: icon="😐"; break;
      case 3: icon="😢"; break;
      case 4: icon="😠"; break;
    }

    const container = document.querySelector(".container");
    let weatherBox = document.querySelector(".weather-box");
    if(!weatherBox){
      weatherBox = document.createElement("div");
      weatherBox.className="weather-box";
      container.insertBefore(weatherBox, container.querySelector(".buttons"));
    }
    weatherBox.innerHTML = `${temp}°C / ${weather} <span class="aqi-icon">${icon}</span>`;

  }catch(err){ console.log("에러:",err); }
}

/* 버튼 글리치 효과 */
function flashEffect(){
  greeting.style.textShadow=`0 0 60px var(--primary-color),0 0 90px var(--primary-color)`;
  greeting.classList.add("glitch");
  setTimeout(()=>{
    greeting.style.textShadow="";
    greeting.classList.remove("glitch");
  },250);
}

/* 버튼 이벤트 + 색상 변경 */
krBtn.addEventListener("click", ()=>{
  currentCountry="KR"; city="Busan";
  // 진한 파랑 적용
  document.documentElement.style.setProperty('--primary-color','#1E90FF');
  document.documentElement.style.setProperty('--shadow-color','rgba(30,144,255,0.7)');
  document.documentElement.style.setProperty('--border-color','#1E90FF');

  updateGreeting(); fetchWeather(); flashEffect();
});

jpBtn.addEventListener("click", ()=>{
  currentCountry="JP"; city="Tsushima";
  // 붉은색 해즈빈 느낌 복원
  document.documentElement.style.setProperty('--primary-color','#ff2a2a');
  document.documentElement.style.setProperty('--shadow-color','rgba(255,0,0,0.7)');
  document.documentElement.style.setProperty('--border-color','#ff0000');

  updateGreeting(); fetchWeather(); flashEffect();
});

/* 초기 실행 */
updateGreeting(); fetchWeather();

/* 1초마다 시간 갱신 */
setInterval(()=>{
  const now=new Date();
  timeDisplay.textContent = now.toLocaleTimeString();
},1000);