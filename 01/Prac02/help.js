function CharCount(str) {
    let obj = {};
    for (a = 0; a < str.length; a++) {
        Object.keys(obj).includes(str[a])
            ? obj = { ...obj, [str[a]]: obj[str[a]] + 1 }
            : obj = { ...obj, [str[a]]: 1 };
    }
    return obj
}
Object.entries(CharCount('This is Sachin Mishra')).map((item) => console.log(item[0], item[1]))
console.log(__dirname)