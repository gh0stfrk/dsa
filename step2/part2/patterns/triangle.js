(() => {
    // Triangle 

    const printTriangle = ({ height = 5, type = "default" }) => {
        if (type === "default") {
            // ***** Pattern on all rows
            for (let columns = 0; columns < height; columns++) {
                process.stdout.write("*".repeat(columns + 1))
                console.log()
            }
            return
        }

        if (type === "sameNumberRows") {
            // 1
            // 22 
            // 333 
            for (let rows = 0; rows < height; rows++) {
                for (let columns = 0; columns <= rows; columns++) {
                    process.stdout.write(`${rows + 1}`) // Printing rows 
                }
                console.log()
            }
            return
        }

        if (type === "incrementalRows") {
            // 1
            // 12
            // 123
            for (let rows = 0; rows < height; rows++) {
                for (let columns = 0; columns <= rows; columns++) {
                    process.stdout.write(`${columns + 1}`)
                }
                console.log()
            }
            return
        }
    }




    // Inverted Triangle 

    const printInvertedTriangle = ({ height = 5, type = "default" }) => {
        if (type === "default") {
            for (let columns = height; columns > 0; columns--) {
                process.stdout.write("*".repeat(columns))
                console.log()
            }
            return
        }

        if (type === "incrementalRows") {
            for (let rows = height; rows > 0; rows--) {
                for (let columns = 0; columns < rows; columns++) {
                    process.stdout.write(`${columns + 1}`)
                }
                console.log()
            }
        }
    }


    try {

        // printTriangle({ type: "incrementalRows" })
        // printInvertedTriangle(10)
        printInvertedTriangle({ height: 5, type: "default" })
    } catch (error) {
        console.log(error)
    }
})()