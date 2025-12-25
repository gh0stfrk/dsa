
/**
 * Prints a full triangle on the screen
 * @param {height, type, paddingChar, symbolChar} options 
 */
const fullTriangle = ({
    height = 5,
    paddingChar = ' ',
    symbolChar = '*',
    isHalf = false
}) => {
    for (let triangleHeight = 1; triangleHeight <= height; triangleHeight++) {
        // Calculating the number of 'characters' in a row based on the height 
        // Padding is calculated is by finding the xth odd number
        // x = 2(k) - 1

        const totalRowLength = (2 * height) - 1;
        const symbolLength = (2 * triangleHeight) - 1;
        const paddingLength = (totalRowLength - symbolLength) / 2;

        const startPad = isHalf ? '' : paddingChar.repeat(paddingLength);

        process.stdout.write(
            `${startPad +
            symbolChar.repeat(symbolLength) +
            paddingChar.repeat(paddingLength)}\n`);
    }
}

const reverseFullTriangle = ({
    height = 5,
    paddingChar = ' ',
    symbolChar = '*',
    isHalf = false
}) => {
    for (let triangleHeight = height; triangleHeight >= 1; triangleHeight--) {

        const totalRowLength = (2 * height) - 1;
        const symbolLength = (2 * triangleHeight) - 1;
        const paddingLength = (totalRowLength - symbolLength) / 2;

        const startPad = isHalf ? '' : paddingChar.repeat(paddingLength);

        process.stdout.write(
            `${startPad +
            symbolChar.repeat(symbolLength) +
            paddingChar.repeat(paddingLength)}\n`);
    }
}

// Example of code reuseability 

const diamond = ({ height = 5, symbolChar = '*' }) => {
    fullTriangle({ height, symbolChar });
    reverseFullTriangle({ height, symbolChar })
}

const halfDiamond = ({ peak = 5, symbolChar = '*' }) => {
    const diamondHeight = (2 * peak) - 1;

    for (let currentRowIdx = 1; currentRowIdx <= diamondHeight; currentRowIdx++) {
        let numberOfPrintableSymbolsPerRow = currentRowIdx;

        if (currentRowIdx > peak) {
            numberOfPrintableSymbolsPerRow = diamondHeight - currentRowIdx + 1;
        }

        process.stdout.write(symbolChar.repeat(numberOfPrintableSymbolsPerRow) + '\n');
    }
}


// fullTriangle({ height: 12 })
// reverseFullTriangle({ height: 12, symbolChar: '^' })
// diamond({ height: 10, symbolChar: '%' })
halfDiamond({ peak: 19, symbolChar: '^' });





