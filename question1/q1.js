const { Heap } = require('heap-js');
const { open } = require('node:fs/promises');

const getTopElements = function(input, isMax = true) {
    let countMap = new Map()

    for(let i = 0; i < input.length; i++) {
      const current = countMap.get(input[i]);
      if(current){
        countMap.set(input[i], current + 1)
      } else {
        countMap.set(input[i], 1)
      }
    }

    let heap = isMax ? new Heap((a, b) => a[1] - b[1]) : new Heap((a, b) => b[1] - a[1]);

    for (const [key, value] of countMap) {
        heap.add([key,value])
    }

    let res = 1;
    let count = 0;

    while(count < 3) {
        const entry = heap.pop()
        res = res * entry[0]
        count++
    }

    return res;
}

async function readLines(filePath) {
  const file = await open(filePath);

  let output = [];
  for await (const line of file.readLines()) {
    output.push(line);
  }

  return output;
}

(async () => {
    const input = await readLines('./input.txt');
    console.log('Max: ' + getTopElements(input, true));
    console.log('Min: ' + getTopElements(input, false));
})();