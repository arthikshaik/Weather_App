function Showweather(){
  let input = document.getElementById('city')
  getweather(input.value);
}

async function getweather(city){
  const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '3863075cd8msha7852c15b12c713p13f840jsn7bc14dfe7bb3',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	displayData(result.main.temp);
} catch (error) {
	console.log(error.message);
}
}

function displayData(data){
  let container = document.getElementById("main");
  container.innerHTML=
  `<h3>TEMPARATURE : ${data}</h3>`
}