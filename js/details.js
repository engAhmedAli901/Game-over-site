import { games } from "./games.js";
// let x = new games
let datadetails
export class showdetails{
    async details(id){
        const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '3823a88c0bmsh5ba4c109f6e4304p18e2e9jsn64a9f7933587',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
} 
 let response =await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,options)
  datadetails = await response.json()
  console.log(datadetails);
  
  this.displaydetails()
    }


    displaydetails(){
        let cartona2 = `<div class="container">
          <header class="d-flex justify-content-between">
            <h3 class="text-white">Details Game</h3>
            <i onclick="closedetails()" class="fa-solid fa-xmark fs-3 text-secondary" style="cursor: pointer;"></i>
          </header>
          <div class="row" id="DetailsRowData">
            <div class="col-md-4">
              <div class="inner">
                <img class="w-100" src="${datadetails.thumbnail}" alt="" />
              </div>
            </div>
            <div class="col-md-8">
              <div class="inner">
                <h3>Title: ${datadetails.title}</h3>
                <h6 class="pt-2">
                  Category:
                  <span class="text-black bg-info" style="font-size: small"
                    >${datadetails.genre}</span
                  >
                </h6>
                <h6 class="pt-3">
                  Platform:
                  <span class="text-black bg-info" style="font-size: small"
                    >${datadetails.platform}</span
                  >
                </h6>
                <h6 class="pt-3">
                  Status:
                  <span class="text-black bg-info" style="font-size: small"
                    >${datadetails.status}</span
                  >
                </h6>
                <p class="pt-3">
                  ${datadetails.description}
                </p>
                <button id="showgame" class="btn text-white border-warning"><a class=" text-decoration-none text-white" href=${datadetails.game_url}>Show Game</a></button>
              </div>
            </div>
          </div>
        </div>` 
            document.getElementById("details").innerHTML= cartona2
            document.getElementById("games").classList.add("d-none")
            document.querySelector("#details").classList.remove("d-none")
    }
}
let gamedetails = new showdetails
gamedetails.details
