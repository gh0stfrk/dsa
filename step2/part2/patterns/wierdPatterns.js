const alternateSymbolTriangle = ({ symbols = ['1', '0'], height = 5 }) => {
    for (let currentRow = 1; currentRow <= height; currentRow++) {
        let column = '';
        for (let currentColumn = 0; currentColumn < currentRow; currentColumn++) {

            /*
                // The naive approach

                const isEvenPosition = currentColumn % 2 === 0 && currentRow % 2 === 0;
                const isOddPosition = currentColumn % 2 !== 0 && currentRow % 2 !== 0;

                if (isEvenPosition || isOddPosition) {
                    column += symbols[1];
                } else {
                    column += symbols[0];
                }

            */

            // Cleaner approach
            const symbolIndex = (currentRow + currentColumn) % 2;
            column += symbols[symbolIndex];


        }

        console.log(column);
    }

}

alternateSymbolTriangle({
    symbols: ['#', '*'],
    height: 10
});
