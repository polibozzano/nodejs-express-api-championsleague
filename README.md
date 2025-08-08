# ⚽ Football Players API - Express

A simple and educational REST API built with Express and TypeScript that returns detailed information about football players, including their clubs, nationalities, positions, and in-game statistics. Ideal for learning, practicing back-end architecture, or serving as a mock API for front-end projects.

## Technologies

- Node.js
- Express
- TypeScript

## API Endpoints
The API includes routes to:
- List all players
- Get a player by ID
- Create, update, and delete players
- List all clubs associated with the players

Below are some usage examples:


### `GET /api/players`

Returns a list of all players with their general information and statistics.

**Example response:**
```json
{
  "players": [
    {
      "id": 1,
      "name": "Lionel Messi",
      "club": "Paris Saint-Germain",
      "nationality": "Argentina",
      "position": "Forward",
      "statistics": {
        "Overall": 93,
        "Pace": 85,
        "Shooting": 94,
        "Passing": 91,
        "Dribbling": 95,
        "Defending": 38,
        "Physical": 65
      }
    },
    ...
  ]
}
```
---

### `GET /api/players/:id`
Returns a specific player by ID.

Example request:
`GET /api/players/2`
| Response:
```js
{
  "id": 2,
  "name": "Cristiano Ronaldo",
  "club": "Al-Nassr",
  "nationality": "Portugal",
  "position": "Forward",
  "statistics": {
    "Overall": 91,
    "Pace": 87,
    "Shooting": 93,
    "Passing": 82,
    "Dribbling": 88,
    "Defending": 35,
    "Physical": 78
  }
}
```
If the player is not found:
```js
{
  "message": "No Content"
}
```
---
### `POST /api/players`
Creates a new player.

Request body:
```js
{
  "id": 99,
  "name": "New Player",
  "club": "New Club",
  "nationality": "Country",
  "position": "Midfielder",
  "statistics": {
    "Overall": 80,
    "Pace": 75,
    "Shooting": 78,
    "Passing": 80,
    "Dribbling": 82,
    "Defending": 60,
    "Physical": 70
  }
}

```
Response:
```js
{
  "message": "Created"
}
```

---

## How to Run This Project
1. Clone this repository:
```bash
git clone https://github.com/polibozzano/nodejs-express-api-championsleague.git
cd nodejs-express-api-championsleague
```
2. Install dependencies:
```bash
npm install
```
3. Configure environment variables (create a .env file if needed):
```bash
PORT=3333
```
4. Start the server:
```bash
npm run start:dev
```
The server will be running at:
http://localhost:3333

---
## Use Cases
- Practice RESTful API structure and HTTP methods
- Learn middleware, services, controllers, and separation of concerns in back-end architecture
- Consume mock football data in front-end apps
- Ideal for beginner full-stack projects or educational purposes
---
## License
This project is licensed under the MIT License. Feel free to use, modify, and share it!
