import { display } from "./UI.js";
import { games } from "./games.js";
import { showdetails } from "./details.js";

let lastdata = new games
lastdata.setgames("mmorpg")

let detailsdata = new showdetails
let gamesection = document.getElementById("games")
let detailssection = document.querySelector("#details")
window.closedetails = function(){
    gamesection.classList.remove("d-none")
    detailssection.classList.add("d-none")
}