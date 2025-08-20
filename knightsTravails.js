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
    console.log("inside while loop");
    for (const [dx, dy] of knightMovesOffsets) {
      const nextX = currentSquare[0] + dx;
      const nextY = currentSquare[1] + dy;
      const nextSquare = [nextX, nextY];
      console.log("inside for loop");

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

// const v = knightMoves([3, 3], [0, 0]);
// console.log(v);

const path2 = knightMoves([0, 0], [10, 0]);
if (path2) {
  console.log(`You made it in ${path2.length - 1} moves! Here's your path:`);
  path2.forEach((square) => console.log(square));
} else {
  console.log("No path found.");
}
