export let bord = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// הדפסת הלוח
export function print_bord(bord) {
  for (let i = 0; i < bord.length; i += 3) {
    console.log(bord[i], bord[i + 1], bord[i + 2]);
  }
}

// שינוי לX\O
export function change_bord(bord, num, change) {
  if (typeof bord[num] === "number") {
    bord[num] = change;
  } else {
    console.log("Cell not available");
  }
}
// בדיקת נצחון
export function checkWin(bord) {
  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;

    if (
      bord[a] &&
      bord[a] === bord[b] &&
      bord[a] === bord[c]
    ) {
      return true;
    }
  }

  return false;
}

// בדיקה אם הלוח התמלא
export function check_end_game(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] === "number") {
      return true;
    }
  }
  console.log("game end");
  return false;
}
// החלפת שחקנים
export function switch_player(player) {
  if (player == "x") {
    player = "o";
  } else if (player === "o") {
    player = "x";
  }
  return player;
}
