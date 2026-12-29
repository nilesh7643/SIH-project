const cities = {
  up: ["Varanasi", "Lucknow", "Agra"],
  raj: ["Jaipur", "Udaipur", "Jodhpur"],
  mh: ["Mumbai", "Pune", "Aurangabad"]
};

const places = {
  "Varanasi": [
    {
      name: "Kashi Vishwanath Temple",
      img: "https://upload.wikimedia.org/wikipedia/commons/7/75/Kashi_Vishwanath_Temple.jpg",
      desc: "One of the most sacred temples in India dedicated to Lord Shiva.",
      tips: "Best time to visit is early morning. Carry light clothes and respect temple rules."
    },
    {
      name: "Dashashwamedh Ghat",
      img: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Dashashwamedh_Ghat.jpg",
      desc: "Main ghat of Varanasi, famous for evening Ganga Aarti.",
      tips: "Reach by 5:30 PM for the evening Aarti. Keep your belongings safe in the crowd."
    }
  ],
  "Jaipur": [
    {
      name: "Hawa Mahal",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Hawa_Mahal_2011.jpg",
      desc: "Iconic palace known as the 'Palace of Winds' built in 1799.",
      tips: "Visit in the morning for best lighting. Great spot for photography."
    }
  ],
  "Mumbai": [
    {
      name: "Gateway of India",
      img: "https://upload.wikimedia.org/wikipedia/commons/0/08/Gateway_of_India_2012.jpg",
      desc: "Historic arch monument overlooking the Arabian Sea.",
      tips: "Early morning or late evening is best to avoid crowds."
    }
  ]
};

function loadCities() {
  const state = document.getElementById("stateSelect").value;
  const citySelect = document.getElementById("citySelect");
  citySelect.innerHTML = "<option value=''>-- Select City --</option>";

  if (cities[state]) {
    cities[state].forEach(city => {
      const opt = document.createElement("option");
      opt.value = city;
      opt.textContent = city;
      citySelect.appendChild(opt);
    });
  }
  document.getElementById("placesContainer").innerHTML = "";
}

function showPlaces() {
  const city = document.getElementById("citySelect").value;
  const container = document.getElementById("placesContainer");
  container.innerHTML = "";

  if (places[city]) {
    places[city].forEach(place => {
      const card = document.createElement("div");
      card.className = "place-card";
      card.innerHTML = `
        <img src="${place.img}" alt="${place.name}">
        <h3>${place.name}</h3>
        <p>${place.desc}</p>
        <div class="tips"><strong>Travel Tip:</strong> ${place.tips}</div>
      `;
      container.appendChild(card);
    });
  }
}
