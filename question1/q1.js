const { Heap } = require('heap-js');
const { open } = require('node:fs/promises');

const getTopElements = function(input) {
    let countMap = new Map()

    let i = 0;
    while(i < input.length) {
      const current = countMap.get(input[i]);
      if(current){
        countMap.set(input[i], current + 1)
      } else {
        countMap.set(input[i], 1)
      }
      i++;
    }

    let maxHeap = new Heap((a, b) => b[1] - a[1]);

    for (const [key, value] of countMap) {
        maxHeap.add([key,value])
    }

    let result = 1;
    let count = 0;

    while(count < 3) {
        const entry = maxHeap.pop()
        console.log(entry);
        result = result * entry[0]

        count++
    }


    return result;
}

async function readLines(filePath) {
  console.log("in read line")
  const file = await open(filePath);

  let output = [];
  for await (const line of file.readLines()) {
    output.push(line);
  }

  return output;
}

(async () => {
    const input = await readLines('./input.txt');
    console.log(getTopElements(input));
})();