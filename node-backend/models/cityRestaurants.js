const mongoose = require("mongoose");
const { restaurantSchema } = require("./restaurants");

const cityRestaurantsSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
  },
  restaurants: [restaurantSchema],
}, { timestamps: true });

module.exports = mongoose.model(
  "CityRestaurants",
  cityRestaurantsSchema,
  "cityRestaurants"
);

