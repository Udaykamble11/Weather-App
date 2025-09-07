const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '9c7c3c2d71msh34faa606a178791p17ebccjsn625e3b7a1232',
		'x-rapidapi-host': 'weather-by-api-ninjas.p.rapidapi.com'
	}
};

fetch('https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city=Seattle',options)
.then(response => response.json())
.then(response => console.log(response))
.catch(err => console.error(err));