<template>
  <div :class="['app-container', weatherClass]">
    <h1>🌤 Weather App</h1>

    <input
      v-model="city"
      @keyup.enter="getWeather"
      placeholder="Enter city name"
      class="input-box"
    />

    <button @click="getWeather">Get Weather</button>

    <div v-if="weather">
      <h2>{{ weather.name }}, {{ weather.sys.country }}</h2>
      <p>{{ weather.main.temp }}°C</p>
      <p>{{ weather.weather[0].description }}</p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      city: "London",
      weather: null,
      apiKey: "YOUR_API_KEY", // replace with your API key
    };
  },
  computed: {
    weatherClass() {
      if (!this.weather) return "";
      const condition = this.weather.weather[0].main.toLowerCase();
      if (condition.includes("rain")) return "rainy";
      if (condition.includes("cloud")) return "cloudy";
      if (condition.includes("clear")) return "sunny";
      return "default";
    },
  },
  methods: {
    async getWeather() {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${this.city}&appid=${this.apiKey}&units=metric`
        );
        this.weather = response.data;
      } catch (error) {
        alert("City not found!");
      }
    },
  },
  mounted() {
    this.getWeather(); 
  },
};
</script>

<style>
.app-container {
  text-align: center;
  padding: 20px;
  min-height: 100vh;
  transition: background 0.5s ease;
}

.input-box {
  padding: 8px;
  margin: 10px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}


.sunny {
  background: linear-gradient(to top, #fddb92, #d1fdff);
  color: #333;
}

.rainy {
  background: linear-gradient(to top, #3a6073, #16222a);
  color: #fff;
}

.cloudy {
  background: linear-gradient(to top, #d7d2cc, #304352);
  color: #fff;
}

.default {
  background: #eee;
}
</style>
