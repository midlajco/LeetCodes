/**
 * @param {number[][]} image
 * @return {number[][]}
 */
var flipAndInvertImage = function(image) {
    let n = image.length;
    let mid = Math.floor(n / 2);
    console.log(mid)
    for(let i = 0; i < n; i++) {
        for(let j = 0; j < mid; j++) {
            let temp = image[i][j]
            image[i][j] = image[i][n - j - 1]
            image[i][n - j - 1] = temp
        }

        for(let k = 0; k < n; k++) {
            if(image[i][k] === 1) image[i][k] = 0
            else image[i][k] = 1
        }
    }
    return image
};