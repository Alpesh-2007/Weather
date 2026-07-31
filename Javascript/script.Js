var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// DEFINE CITIES DATA SHOW

document.querySelector(".cities").onclick = function (e) {

    if (e.target.tagName === "LI") {

        let city = e.target.innerText;

        document.querySelector("input").value = city;

        document.querySelector("button").click();

    }

};

// Default city

let city = ("Morbi");

function getWeather(city) {

    // document.querySelector('button').onclick = function () {
    //     let city = document.querySelector('input').value;

    const WEATHER_API = `https://api.weatherapi.com/v1/current.json?key=e26ee2f87b994c98863100552231608&q=${city}`;

    fetch(WEATHER_API).then((response) => {
        response.json().then((data) => {
            document.querySelector('.temp').innerText = data.current.temp_c + "°";
            document.querySelector('h1').innerText = data.location.name;
            document.querySelector('p').innerText = data.location.localtime;
            let date = new Date(data.location.localtime);
            let day = days[date.getDay()];
            let time = date.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit"
            });

            let fullDate = date.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });

            document.querySelector(".city p").innerText =
                `${time} - ${day}, ${fullDate}`;

            document.querySelector('.image').attributes.src.value = "https:" + data.current.condition.icon;

            document.querySelector('.about-text').innerText = data.current.condition.text;

            document.querySelector('.cloudy').innerText = data.current.cloud + "%";
            document.querySelector('.humidity').innerText = data.current.humidity + "%";
            document.querySelector('.wind').innerText = data.current.wind_kph + "kmh";

            // console.log(data);



        });
    });



    // const WEATHER_API = `https://api.weatherapi.com/v1/current.json?key=e26ee2f87b994c98863100552231608&q=${city}`;

    fetch(WEATHER_API).then((response) => {
        response.json().then((data) => {
            document.querySelector('.temp').innerText = data.current.temp_c + "°";
            document.querySelector('h1').innerText = data.location.name;
            document.querySelector('p').innerText = data.location.localtime;
            let date = new Date(data.location.localtime);
            let day = days[date.getDay()];
            let time = date.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit"
            });

            let fullDate = date.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });

            document.querySelector(".city p").innerText =
                `${time} - ${day}, ${fullDate}`;

            document.querySelector('.image').attributes.src.value = "https:" + data.current.condition.icon;

            document.querySelector('.about-text').innerText = data.current.condition.text;

            document.querySelector('.cloudy').innerText = data.current.cloud + "%";
            document.querySelector('.humidity').innerText = data.current.humidity + "%";
            document.querySelector('.wind').innerText = data.current.wind_kph + "kmh";



            const weather = data.current.condition.text.toLowerCase();
            const weatherCode = data.current.condition.code;


            if (weatherCode == 1000) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/sunny.jpg')"
            }
            else if (weatherCode == 1003 || weatherCode == 1006 || weatherCode == 1009) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/cloudy.jpg')"
            }
            else if (weatherCode == 1012 || weatherCode == 1015) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/haze.jpg')"
            }
            else if (weatherCode == 1018) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/blowingdust.jpg')"
            }
            else if (weatherCode == 1021 || weatherCode == 1024 || weatherCode == 1027 || weatherCode == 1045 || weatherCode == 1048) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/dust.jpg')"
            }
            else if (weatherCode == 1030 || weatherCode == 1135 || weatherCode == 1147) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/mist.jpg')"
            }
            else if (weatherCode == 1033 || weatherCode == 1036 || weatherCode == 1039 || weatherCode == 1042) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/smoke.jpg')"
            }
            else if (weatherCode == 1063) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/rainpossible.jpg')"
            }
            else if (weatherCode == 1066) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/snowpossible.jpg')"
            }
            else if (weatherCode == 1069 || weatherCode == 1168 || weatherCode == 1171 || weatherCode == 1198 || weatherCode == 1201 || weatherCode == 1204 || weatherCode == 1207 || weatherCode == 1237 || weatherCode == 1249 || weatherCode == 1252 || weatherCode == 1261 || weatherCode == 1264) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/ice.jpg')"
            }
            else if (weatherCode == 1072 || weatherCode == 1150 || weatherCode == 1153) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/frdrizzle.jpg')"
            }
            else if (weatherCode == 1087) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/outbreak.jpg')"
            }
            else if (weatherCode == 1114 || weatherCode == 1117 || weatherCode == 1279 || weatherCode == 1282) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/blowingsnow.jpg')"
            }
            else if (weatherCode == 1180 || weatherCode == 1183 || weatherCode == 1186 || weatherCode == 1189 || weatherCode == 1240 || weatherCode == 1243 || weatherCode == 1246) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/moderaterain.jpg')"
            }
            else if (weatherCode == 1192 || weatherCode == 1195) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/heavyrain.jpg')"
            }
            else if (weatherCode == 1210 || weatherCode == 1213 || weatherCode == 1216 || weatherCode == 1219 || weatherCode == 1255 || weatherCode == 1258) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/moderatesnow.jpg')"
            }
            else if (weatherCode == 1222 || weatherCode == 1225) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/heavysnow.jpg')"
            }
            else if (weatherCode == 1273 || weatherCode == 1276) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/lightrain.jpg')"
            }
            else {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/clear.jpg')"

            }

        });
    });



}
getWeather(city);

// ----


document.querySelector('button').onclick = function () {
    let city = document.querySelector('input').value;

    const WEATHER_API = `https://api.weatherapi.com/v1/current.json?key=e26ee2f87b994c98863100552231608&q=${city}`;

    fetch(WEATHER_API).then((response) => {
        response.json().then((data) => {
            document.querySelector('.temp').innerText = data.current.temp_c + "°";
            document.querySelector('h1').innerText = data.location.name;
            document.querySelector('p').innerText = data.location.localtime;
            let date = new Date(data.location.localtime);
            let day = days[date.getDay()];
            let time = date.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit"
            });

            let fullDate = date.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });

            document.querySelector(".city p").innerText =
                `${time} - ${day}, ${fullDate}`;

            document.querySelector('.image').attributes.src.value = "https:" + data.current.condition.icon;

            document.querySelector('.about-text').innerText = data.current.condition.text;

            document.querySelector('.cloudy').innerText = data.current.cloud + "%";
            document.querySelector('.humidity').innerText = data.current.humidity + "%";
            document.querySelector('.wind').innerText = data.current.wind_kph + "kmh";

            // console.log(data);

        });
    });
}

// BG IMAGE CHANGE 

document.querySelector('button').onclick = function () {
    let city = document.querySelector('input').value;


    const WEATHER_API = `https://api.weatherapi.com/v1/current.json?key=e26ee2f87b994c98863100552231608&q=${city}`;

    fetch(WEATHER_API).then((response) => {
        response.json().then((data) => {
            document.querySelector('.temp').innerText = data.current.temp_c + "°";
            document.querySelector('h1').innerText = data.location.name;
            document.querySelector('p').innerText = data.location.localtime;
            let date = new Date(data.location.localtime);
            let day = days[date.getDay()];
            let time = date.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit"
            });

            let fullDate = date.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });

            document.querySelector(".city p").innerText =
                `${time} - ${day}, ${fullDate}`;

            document.querySelector('.image').attributes.src.value = "https:" + data.current.condition.icon;

            document.querySelector('.about-text').innerText = data.current.condition.text;

            document.querySelector('.cloudy').innerText = data.current.cloud + "%";
            document.querySelector('.humidity').innerText = data.current.humidity + "%";
            document.querySelector('.wind').innerText = data.current.wind_kph + "kmh";



            const weather = data.current.condition.text.toLowerCase();
            const weatherCode = data.current.condition.code;


            if (weatherCode == 1000) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/sunny.jpg')"
            }
            else if (weatherCode == 1003 || weatherCode == 1006 || weatherCode == 1009) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/cloudy.jpg')"
            }
            else if (weatherCode == 1012 || weatherCode == 1015) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/haze.jpg')"
            }
            else if (weatherCode == 1018) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/blowingdust.jpg')"
            }
            else if (weatherCode == 1021 || weatherCode == 1024 || weatherCode == 1027 || weatherCode == 1045 || weatherCode == 1048) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/dust.jpg')"
            }
            else if (weatherCode == 1030 || weatherCode == 1135 || weatherCode == 1147) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/mist.jpg')"
            }
            else if (weatherCode == 1033 || weatherCode == 1036 || weatherCode == 1039 || weatherCode == 1042) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/smoke.jpg')"
            }
            else if (weatherCode == 1063) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/rainpossible.jpg')"
            }
            else if (weatherCode == 1066) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/snowpossible.jpg')"
            }
            else if (weatherCode == 1069 || weatherCode == 1168 || weatherCode == 1171 || weatherCode == 1198 || weatherCode == 1201 || weatherCode == 1204 || weatherCode == 1207 || weatherCode == 1237 || weatherCode == 1249 || weatherCode == 1252 || weatherCode == 1261 || weatherCode == 1264) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/ice.jpg')"
            }
            else if (weatherCode == 1072 || weatherCode == 1150 || weatherCode == 1153) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/frdrizzle.jpg')"
            }
            else if (weatherCode == 1087) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/outbreak.jpg')"
            }
            else if (weatherCode == 1114 || weatherCode == 1117 || weatherCode == 1279 || weatherCode == 1282) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/blowingsnow.jpg')"
            }
            else if (weatherCode == 1180 || weatherCode == 1183 || weatherCode == 1186 || weatherCode == 1189 || weatherCode == 1240 || weatherCode == 1243 || weatherCode == 1246) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/moderaterain.jpg')"
            }
            else if (weatherCode == 1192 || weatherCode == 1195) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/heavyrain.jpg')"
            }
            else if (weatherCode == 1210 || weatherCode == 1213 || weatherCode == 1216 || weatherCode == 1219 || weatherCode == 1255 || weatherCode == 1258) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/moderatesnow.jpg')"
            }
            else if (weatherCode == 1222 || weatherCode == 1225) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/heavysnow.jpg')"
            }
            else if (weatherCode == 1273 || weatherCode == 1276) {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/lightrain.jpg')"
            }
            else {
                document.querySelector(".container").style.backgroundImage = " url('Accesst/clear.jpg')"

            }

        });
    });
}