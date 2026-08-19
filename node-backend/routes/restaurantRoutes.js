const express = require("express");
const axios = require("axios");
const CityRestaurants = require("../models/cityRestaurants");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

router.get("/search", async (req, res) => {
  try {
    const searchText = req.query.q;

    if (!searchText) {
      return res.status(400).json({ success: false, message: "Please provide a search term" });
    }

    const regex = new RegExp(searchText, "i");

    // ==========================================
    // STEP 1: Pehle MONGODB me search karein
    // ==========================================
    const cityDocs = await CityRestaurants.find({
      $or: [
        { city: regex },
        { "restaurants.cuisine": regex },
        { "restaurants.name": regex }
      ]
    });

    let matchedRestaurants = [];

    if (cityDocs && cityDocs.length > 0) {
      cityDocs.forEach(doc => {
        if (regex.test(doc.city)) {
          matchedRestaurants.push(...doc.restaurants);
        } else {
          doc.restaurants.forEach(restaurant => {
            if (regex.test(restaurant.name) || restaurant.cuisine.some(c => regex.test(c))) {
              matchedRestaurants.push(restaurant);
            }
          });
        }
      });

      // Agar DB me data mil gaya, toh yahi se return kar do
      if (matchedRestaurants.length > 0) {
        return res.json({
          success: true,
          source: "MongoDB",
          count: matchedRestaurants.length,
          restaurants: matchedRestaurants
        });
      }
    }

    // ==========================================
    // STEP 2: Agar DB me NAHI mila, toh GEOAPIFY hit karein
    // ==========================================
    const apiKey = process.env.GEOAPIFY_API_KEY;

    // A. City ke naam se Latitude/Longitude nikalein
    const geoUrl = `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(searchText)}&apiKey=${apiKey}`;
    const geoResponse = await axios.get(geoUrl);

    // Agar Geoapify ko wo city hi nahi mili
    if (!geoResponse.data.features || geoResponse.data.features.length === 0) {
      return res.status(404).json({ success: false, message: "No restaurants or city found for this search" });
    }

    const { lat, lon } = geoResponse.data.features[0].properties;

    // B. Us Lat/Lon se Restaurants nikalein
    const placesUrl = `https://api.geoapify.com/v2/places?categories=catering.restaurant&filter=circle:${lon},${lat},5000&bias=proximity:${lon},${lat}&limit=20&apiKey=${apiKey}`;
    const placesResponse = await axios.get(placesUrl);

    // Frontend ko wahi format chahiye jo DB deta hai, isliye map karke clean kar rahe hain
    const fetchedRestaurants = placesResponse.data.features.map(item => ({
      id: item.properties.place_id,
      name: item.properties.name || "Unknown Restaurant",
      address: item.properties.formatted || item.properties.address_line2,
      distance: item.properties.distance,
      lat: item.properties.lat,
      lon: item.properties.lon,
      cuisine: ["Multi-Cuisine"], // API direct cuisine nahi deti, default set kiya
      rating: 4.2 // API direct rating nahi deti, default set kiya
    }));

    res.json({
      success: true,
      source: "Geoapify API",
      count: fetchedRestaurants.length,
      restaurants: fetchedRestaurants
    });

  } catch (error) {
    console.error("Search API Error:", error.message);
    res.status(500).json({ success: false, message: "Server Error while searching" });
  }
});



router.get("/nearby", async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({
        success: false,
        message: "Latitude and Longitude required"
      });
    }

    const apiKey = process.env.GEOAPIFY_API_KEY;

    const url =
      `https://api.geoapify.com/v2/places` +
      `?categories=catering.restaurant` +
      `&filter=circle:${lon},${lat},5000` +
      `&bias=proximity:${lon},${lat}` +
      `&limit=20` +
      `&apiKey=${apiKey}`;

    const response = await axios.get(url);

    const restaurants = response.data.features.map(item => ({
      id: item.properties.place_id,
      name: item.properties.name || "Unknown Restaurant",
      address: item.properties.formatted,
      distance: item.properties.distance,
      lat: item.properties.lat,
      lon: item.properties.lon
    }));

    restaurants.sort((a, b) => a.distance - b.distance);

    res.json({
      success: true,
      count: restaurants.length,
      restaurants
    });

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
});

module.exports = router;