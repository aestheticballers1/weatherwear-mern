**WeatherWear** – **Weather-Based Outfit Recommendation Application**

WeatherWear is a full-stack MERN application that combines real-time weather information with personalized clothing recommendations. It helps users decide what to wear based on current weather conditions, personal style preferences and planned activities.

Users can register, log in, search for weather information by city, receive outfit recommendations and save their favourite outfits for future reference.

**Features**
Weather Information
Search current weather by city.
Display temperature, feels-like temperature and temperature range.
View humidity, wind speed and rainfall information.
Retrieve five-day weather forecasts through the backend API.
Display weather conditions using weather icons.
Personalized Outfit Recommendations
Generate recommendations based on temperature.
Consider humidity and rainfall conditions.
Account for wind speed and sunny weather.
Incorporate personal clothing preferences.
Support different clothing styles and activities.
Display clothing categories, recommended items, priorities and explanations.
User Authentication
User registration and login.
Password hashing using bcryptjs.
JWT-based authentication.
Protected application routes.
Persistent authentication during the browser session.
Saved Outfits
Save recommended outfits with a custom title.
Store clothing items and associated activity.
Include available weather snapshot information.
View saved outfits.
Retrieve individual saved outfits.
Delete saved outfits.
Additional Features
Weather search history.
Input validation.
Authentication rate limiting.
Centralized API error handling.
Responsive React interface.
Technology Stack
Layer	Technologies
Frontend	React 19, Vite
Styling	Tailwind CSS 4
Routing	React Router
HTTP client	Axios
Icons	Lucide React
Backend	Node.js, Express.js 5
Database	MongoDB
ODM	Mongoose
Authentication	JSON Web Tokens
Password security	bcryptjs
Validation	express-validator
Security	Helmet, express-rate-limit
Weather provider	OpenWeatherMap
Application Architecture

WeatherWear follows a client-server architecture.

**Frontend**

The React application communicates with the backend through a centralized Axios instance.

The frontend includes:

Authentication pages.
Protected dashboard.
Weather search interface.
Outfit recommendation component.
Saved outfits page.
Reusable navigation and layout components.

**Backend**

The Express backend separates application responsibilities into routes, controllers, services, middleware and database models.

Main backend modules:

auth: registration, login and current-user information.
weather: current weather, forecasts and weather history.
recommendations: personalized clothing recommendations.
outfits: saving, retrieving and deleting outfits.
Database

MongoDB is accessed through Mongoose.

The main data models are:

User
SavedOutfit
WeatherHistory
Recommendation Engine

WeatherWear uses a rule-based recommendation engine rather than an AI-generated recommendation model.

The engine evaluates the available weather information and user preferences.

Recommendation factors
Temperature: selects suitable clothing and layering.
Humidity: considers breathable and moisture-wicking fabrics.
Rain: recommends umbrellas, rain jackets and water-resistant footwear.
Wind: considers wind-resistant outerwear.
Sunlight: suggests sunglasses and sun hats in clear daytime conditions.
Clothing style: supports Casual, Formal, Sporty, Traditional and Minimal preferences.
Activity: supports Office, College, Casual Outing, Exercise and Travel.

The engine combines these results into a structured recommendation containing clothing categories, item descriptions, priorities and reasons.

**Project Structure**
text
WeatherWear/
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   └── recommendations/
│   │   ├── context/
│   │   ├── layout/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── .env
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .code0/
│   └── tasks/
│
├── .gitignore
└── README.md

**Installation and Setup**
Prerequisites

Install the following:

Node.js and npm.
MongoDB database (local installation or MongoDB Atlas).
OpenWeatherMap API key.
Git.
1. Clone the repository
bash
git clone https://github.com/aestheticballers1/weatherwear-mern.git
cd weatherwear-mern

2. Configure the backend
bash
cd server
npm install


Create a .env file inside the server directory using .env.example as a reference.

env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
WEATHER_API_KEY=your_openweather_api_key


Replace the placeholder values with your own credentials.

3. Start the backend

Development mode:

bash
npm run dev


Production-style start:

bash
npm start


The backend uses port 5000 by default.

4. Configure the frontend

Open a separate terminal:

bash
cd client
npm install


Create a .env file in the client directory if required.

env
VITE_API_URL=http://localhost:5000/api


The frontend already uses this URL as its default API base URL.

5. Start the frontend
bash
npm run dev


Vite normally serves the application at:

http://localhost:5173

Make sure both frontend and backend are running.

API Documentation

Base URL:

http://localhost:5000/api

Authentication
Method	Endpoint	Description
POST	/auth/register	Register a new user
POST	/auth/login	Authenticate a user
GET	/auth/me	Retrieve current user
Weather
Method	Endpoint	Description
GET	/weather/current?city=London	Retrieve current weather
GET	/weather/forecast?city=London	Retrieve five-day forecast
GET	/weather/history	Retrieve weather history
POST	/weather/history	Save weather history
GET	/weather/history/:id	Retrieve a history record
DELETE	/weather/history/:id	Delete a history record
Recommendations
Method	Endpoint	Description
GET	/recommendations?city=London	Generate weather-based outfit recommendations
Saved Outfits
Method	Endpoint	Description
GET	/outfits	Retrieve saved outfits
POST	/outfits	Save a new outfit
GET	/outfits/:id	Retrieve an individual outfit
DELETE	/outfits/:id	Delete a saved outfit

Saved outfit and recommendation endpoints require JWT authentication.

Health Check
Method	Endpoint	Description
GET	/api/health	Check server and database status
Environment Variables
Backend
Variable	Purpose
PORT	Backend server port
CLIENT_URL	Allowed frontend origin
MONGO_URI	MongoDB connection string
JWT_SECRET	Secret used for JWT signing
WEATHER_API_KEY	OpenWeatherMap API key
Frontend
Variable	Purpose
VITE_API_URL	Backend API base URL


**Security and Validation**

The application implements several security measures:

Password hashing using bcryptjs.
JWT authentication for protected endpoints.
Helmet security headers.
Authentication rate limiting.
Input validation using express-validator.
CORS configuration using the configured frontend origin.
Centralized handling of unauthorized API responses.

The frontend stores the authentication token in session storage.



Code0, a VS Code development assistant, was used during selected development activities.

The documented activities include:

Creating and integrating a reusable OutfitRecommendation component.
Implementing the save-outfit interaction using the existing Axios client.
Working with existing weather and recommendation data structures.

Further details about the development activities, implementation decisions and verification are documented in CODE0_DOCUMENTATION.md.

**Testing and Verification**

The following checks should be performed before release:

User registration and login.
Invalid authentication requests.
Protected route access.
Weather searches with valid and invalid city names.
Weather-based recommendation generation.
Saving outfits with valid and invalid input.
Retrieving and deleting saved outfits.
Weather history operations.
Frontend production build.

The frontend provides the following scripts:

bash
npm run dev
npm run build
npm run lint
npm run preview


The backend provides:

bash
npm run dev
npm start


Actual test results should be recorded after executing these checks.

**Known Limitations**
Recommendations are generated using predefined rules and thresholds.
Weather information depends on the availability of the external weather service.
Weather searches require a valid API key and internet connectivity.
Current weather data does not always include precipitation probability.
Recommendation quality depends on the accuracy and availability of weather data.

**Future Scope and AI Integration**

WeatherWear currently uses a rule-based recommendation engine. However, the project has potential to evolve into a more intelligent and data-driven fashion recommendation platform.

Planned future enhancements include:

1. AI-Powered Outfit Recommendations
Explore machine learning models to provide more personalized outfit recommendations.
Learn from user preferences, saved outfits and voluntary feedback.
Improve recommendations using historical weather patterns and clothing preferences.
Explore AI-based outfit suggestions for different occasions and activities.
2. Data-Driven Fashion Insights
Collect relevant user preference data with informed consent.
Analyze aggregated fashion trends and seasonal clothing preferences.
Explore insights into popular clothing categories, styles and regional preferences.
Investigate potential applications in fashion market research and demand forecasting.
3. Intelligent Personalization
Introduce feedback-based recommendation improvements.
Explore personalized clothing suggestions based on individual preferences.
Consider visual outfit recommendations and image-based fashion discovery.
4. Privacy and Responsible Data Usage
Obtain appropriate user consent before collecting data for analytics or machine learning.
Minimize collection of personal information.
Use aggregated or anonymized datasets for market analysis wherever possible.
Provide transparency and appropriate controls over user data.
5. AI Virtual Try-On and Personal Avatar
Allow users to upload a personal photograph.
Generate a personalized digital avatar based on the user's image, with appropriate consent.
Virtually visualize recommended clothing on the user's avatar.
Preview complete outfits based on current weather conditions.
Compare different clothing styles, colours and combinations.
Save and revisit generated outfit previews.
Explore integration with AI-powered virtual try-on models.


**Developer**

**Thapan Roy P**

**GitHub**: https://github.com/aestheticballers1

**Project Repository**: https://github.com/aestheticballers1/weatherwear-mern

Developed as part of the Software Developer Intern technical assessment at Frigga Cloud Labs.
