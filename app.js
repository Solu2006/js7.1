function numCounter(text) {
    let count = 0;
    let i = 0;
    while (i < text.length) {
        let letter = text[i];
        if (letter.toLowerCase() !== letter.toUpperCase()) {
            count++;
        }
        i++;
    }
    return count;
}
console.log(numCounter("Salam, !335."))