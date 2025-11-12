import { display } from "./UI.js";
import { showdetails } from "./details.js";
let gamedata = new display()
let det = new showdetails
export class games{
    async setgames(type){
      let Finaldata=await gamedata.displaygames(type)
        let cartona =``
        for(let i=0 ; i<Finaldata.length ; i++){
            cartona+=`<div class="col-lg-3 col-md-6 gy-5 pt-4">
              <div class="inner">
                <div class="card w-100 h-100 cardclick" style="width: 19rem">
                  <img src="${Finaldata[i].thumbnail}" class="card-img-top p-3" style="border-radius: 25px;" alt=+"..." />
                  <div class="card-body">
                    <div class="d-flex justify-content-between">
                      <h5 class="card-title">${Finaldata[i].title}</h5>
                      <p class="text-white rounded-2" style="background-color: #4A6792; font-size: 14px; padding: 2px 8px;">Free</p>
                    </div>
                    <p style="font-size: 14px;" class="card-text text-center text-white-50">
                      ${Finaldata[i].short_description.split(" ").slice(0,8).join()}
                    </p>
                  </div>
                  <div class="card-footer d-flex justify-content-between">
                    <span>${Finaldata[i].genre}</span>
                    <span>${Finaldata[i].platform}</span>
                  </div>
                </div>
              </div>
            </div>` 
        }
        document.getElementById("rowdata").innerHTML=cartona
        for (let i = 0; i < Finaldata.length; i++) {
          document.querySelectorAll(".cardclick").forEach((card , i) => {
            card.addEventListener("click", function()
              {
               det.details(Finaldata[i].id)
            })
          });
        }
    }
}

let displaygamedata = new games()
displaygamedata.setgames("mmorpg")

let mmorpgbtn = document.getElementById("mmorpgbtn")
let shooterbtn = document.getElementById("shooterbtn")
let sailingbtn = document.getElementById("sailingbtn")
let permadeathbtn = document.getElementById("permadeathbtn")
let superherobtn = document.getElementById("superherobtn")
let pixelbtn = document.getElementById("pixelbtn")

    mmorpgbtn.addEventListener("click",function(){
      displaygamedata.setgames("mmorpg")
    })
    shooterbtn.addEventListener("click",function(){
      displaygamedata.setgames("shooter")
    })
    sailingbtn.addEventListener("click",function(){
      displaygamedata.setgames("sailing")
    })
    permadeathbtn.addEventListener("click",function(){
      displaygamedata.setgames("permadeath")
    })
    superherobtn.addEventListener("click",function(){
      displaygamedata.setgames("superhero")
    })
    pixelbtn.addEventListener("click",function(){
      displaygamedata.setgames("pixel")
    })