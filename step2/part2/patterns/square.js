(() => {
    // Square on the screen with a given character

    const printPattern = (symbol = '*', height = 5) => {

        /**
         * Prints a nxn square with the given symbol and height.
         * 
         * printPattern(*, 3)
         * 
         *      ***
         *      ***
         *      ***
         */

        for(let columns = 0; columns < height; columns++){
            for(let rows = 0; rows < height; rows++){
                process.stdout.write(symbol)
            }
            console.log()
        }   
    }

    printPattern('&', 10)
})()