import fs from 'node:fs'

const data = fs.readFileSync('./input.txt', 'utf8');
const splitData = data.trim().split("\n");

function contraptionsGizmosAndApparatuses() {
    const map = {};

    for(let i = 0; i < splitData.length; i++) {
        const santasTool = splitData[i];
        if(map[santasTool] === undefined) {
            map[santasTool] = 1
        } else {
            map[santasTool]++
        }
    }

    const entries = Array.from(Object.entries(map));
    const sortedEntries = entries.sort((a, b) => a[1] - b[1]);
    const topThreeTools = sortedEntries.slice(0, 3);
    const keys = topThreeTools.map((key) => key[0]);
    const product = keys.reduce((accumulator, currentVal) => {
        return accumulator * currentVal
    }, 1)

    console.log(product);

}

contraptionsGizmosAndApparatuses();

// function thingamabobsThingamajigsAndScrews() {
//     const map
// }