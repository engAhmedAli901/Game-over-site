export class display {
  async displaygames(type) {
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "3823a88c0bmsh5ba4c109f6e4304p18e2e9jsn64a9f7933587",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };
    let games = await fetch(
      `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${type}`,
      options
    );
    let data = await games.json();
    console.log(data);
    return data
  }
}