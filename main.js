
import {bord,print_bord,change_bord,checkWin,check_end_game,switch_player} from "./logic_func_finel.js";

import input from "analiza-sync";

function run_game() {
  let flag = true;
  let player = "x";

  while (flag) {
    print_bord(bord);

    let position_input = Number((input(`Player ${player}, enter a number:\n > `)-1)
    );

    change_bord(bord, position_input, player);

    if (checkWin(bord)===true){
      print_bord(bord);
      console.log(`Player ${player} wins!`);
      flag = false;
      continue;
    }

    if (check_end_game(bord) === false) {
      print_bord(bord);
      console.log("game ends in with a tie!");
      flag = false;
      continue;
    }

    player = switch_player(player);
  }
}

run_game();
