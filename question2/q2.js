const fs = require('node:fs');

const stream = fs.createReadStream('./input.txt', { encoding: 'utf8' });


function part1(stream, map, grid) {
  let char;
  let prev = 0
  let res = 0

  while ((char = stream.read(1)) !== null) {
    const cur = map.get(char);
    res = res + grid[prev][cur]
    prev = cur
  }

  console.log(res)
}

function part2(stream, map, grid) {
  let char;
  let countMap = new Map([
    [0, 0],
    [1, 0],
    [2, 0],
    [3, 0],
    [4, 0],
    [5, 0]
  ])

  const order = [0, 5, 4, 3, 2, 1]

  let distances

  while ((char = stream.read(1)) !== null) {
    // convert to: 0, 1, 2
    const charToVal = map.get(char);
    const countOfVal = countMap.get(charToVal);
    countMap.set(charToVal, countOfVal + 1)
  }
  console.log('countmap')
  console.log(countMap)

  // We need to order then iterate through, exhausting
  // each value then moving to the next

  // maybe we dont iterate through, we just get the count!
  let res = 0;
  let prev = 0
  for( let cur of order) {
    const distanceToNext = grid[prev][cur]
    res = res + 6 * (countMap.get(cur) - 1);
    res = res + grid[prev][cur]
    prev = cur
  }
  
  console.log(res)
}

stream.on('readable', () => {
  let grid = Array.from({ length: 6 }, () => Array(6).fill(0));

  for(let x = 0; x < 6; x++) {
    let start = 6 - x;
    for(let y = 0; y < 6; y++) {
      grid[x][y] = start
      start++
      if(start > 6)
        start = 1
    }
  }

  console.log(grid)

  const map = new Map([
    ['r', 0],
    ['o', 1],
    ['y', 2],
    ['g', 3],
    ['b', 4],
    ['v', 5]
  ])

  // part1(stream, map, grid)
  part2(stream, map, grid)
  
});
