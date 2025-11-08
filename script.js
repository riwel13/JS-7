let a = [1, 2, 3]
a[1] = 10
console.log(a);

//

let b = ["q", "w", "e"]
b.push("r")
console.log(b);

//

let c = [1, 2, 3, 4]
let sum = 0

for(let i = 0; i < c.length; i++) {
    sum += c[i]
}
console.log(sum);

//

let d = [1, 2, 3, 4, 5]
for (let i = 0; i < d.length; i++) {
    console.log(d[i]);
}

//

let e = ["pine", "orange", "banana", "pear", "watermelon"]

for (let i = 0; i < e.length; i++) {
    if (e[i].length < 5) {
        continue
    }

    console.log(e[i])
}

//

let f = [1, 2, 3, 4, 25, 5, 6, 7, 8, 9]

let maxNumber = 0

for (i = 0; i < f.length; i++) {
    if (maxNumber < f[i]) {
        maxNumber = f[i]
    }
}
console.log(maxNumber);

//

let g = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for (i = 0; i < g.length; i++) {
    if (g[i] % 2 == 0) {
        console.log(g[i]);
    }
}
