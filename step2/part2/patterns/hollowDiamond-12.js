// Mirror Triangle OR Hollow Diamond


/*

    Mirror Triangle of X height, which also looks like a hollow diamond.

    1      1
    12    21
    123  321
    12344321


    Possible Inputs : 
    - height : The height or the depth of the V in the above example it is 4.

*/


const HollowDiamond = ({ height = 4, padding = ' ' }) => {


    let totalRowLength = (2 * height)

    for (let column = 1; column <= height; column++) {
        let columnMiddlePadding = totalRowLength - ( column * 2 )

        let left = ''

        for (let row = 1; row <= column; row++) {
            left += row
        }

        let pad = padding.repeat(columnMiddlePadding)

        let right = ''

        for(let row = column; row >= 1; row--){
            right += row
        }

        console.log(left+pad+right)
        
    }
}


HollowDiamond({height:9})




