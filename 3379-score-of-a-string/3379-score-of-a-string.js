/**
 * @param {string} s
 * @return {number}
 */
var scoreOfString = function(s) {
    let ans = 0, i = s.length - 1;
    while (i--) ans += Math.abs(s.charCodeAt(i) - s.charCodeAt(i + 1));
    return ans;
};