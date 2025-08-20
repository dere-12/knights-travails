function knightMoves(start, end) {
  if (!isValidMove(start) || !isValidMove(end)) {
    console.log(
      "Invalid start or end coordinates. Must be within [0,0] to [7,7]."
    );
    return null;
  }

  const knightMovesOffsets = [
    [1, 2],
    [1, -2],
    [-1, 2],
    [-1, -2],
    [2, 1],
    [2, -1],
    [-2, 1],
    [-2, -1],
  ];

  if (start[0] === end[0] && start[1] === end[1]) {
    return [start];
  }

  const queue = [[start, [start]]];

  const visited = new Set();
  visited.add(start.toString());

  while (queue.length > 0) {
    const [currentSquare, path] = queue.shift();
    for (const [dx, dy] of knightMovesOffsets) {
      const nextX = currentSquare[0] + dx;
      const nextY = currentSquare[1] + dy;
      const nextSquare = [nextX, nextY];

      if (isValidMove(nextSquare)) {
        const nextSquareString = JSON.stringify(nextSquare);

        if (!visited.has(nextSquareString)) {
          visited.add(nextSquareString);
          const newPath = [...path, nextSquare];

          if (nextSquare[0] === end[0] && nextSquare[1] === end[1]) {
            return newPath;
          }

          queue.push([nextSquare, newPath]);
        }
      }
    }
  }

  return null;
}

function isValidMove(coord) {
  const [x, y] = coord;
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

console.log("\n ************* Knight's Travails Test Cases *************");

console.log("\n ----- Path from [3, 3] to [4, 3] -----");
const path1 = knightMoves([3, 3], [4, 3]);
if (path1) {
  console.log(`You made it in ${path1.length - 1} moves! Here's your path:`);
  path1.forEach((square) => console.log(square));
} else {
  console.log("No path found.");
}

console.log("\n ----- Path from [0, 0] to [0, 7] -----");
const path2 = knightMoves([0, 0], [0, 7]);
if (path2) {
  console.log(`You made it in ${path2.length - 1} moves! Here's your path:`);
  path2.forEach((square) => console.log(square));
} else {
  console.log("No path found.");
}

console.log("\n ----- Path from [0, 0] to [0, 0] -----");
const path3 = knightMoves([0, 0], [0, 0]);
if (path3) {
  console.log(`You made it in ${path3.length - 1} moves! Here's your path:`);
  path3.forEach((square) => console.log(square));
} else {
  console.log("No path found.");
}

console.log("\n ----- Path from [10, 0] to [3, 3] -----");
const path4 = knightMoves([10, 0], [3, 3]);
if (path4) {
  console.log(`You made it in ${path4.length - 1} moves! Here's your path:`);
  path4.forEach((square) => console.log(square));
} else {
  console.log("No path found.");
}

console.log("\n ----- Path from [7, 0] to [0, 7] -----");
const path5 = knightMoves([7, 0], [0, 7]);
if (path5) {
  console.log(`You made it in ${path5.length - 1} moves! Here's your path:`);
  path5.forEach((square) => console.log(square));
} else {
  console.log("No path found.");
}
