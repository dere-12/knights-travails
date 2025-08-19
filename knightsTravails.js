function knightMoves(start, end) {
  if (!isValidMove(start) || !isValidMove(end)) {
    console.error(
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
}

function isValidMove(coord) {
  const [x, y] = coord;
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}
