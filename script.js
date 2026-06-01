// window.addEventListener('DOMContentLoaded', () => {
// const canvas = document.querySelector("canvas");
// const context = canvas.getContext("2d");
// context.fillStyle = "green";
// context.fillRect(160, 90, 16, 16);
// window.addEventListener('click', () => {
//     context.fillStyle = "red";
//     context.clearRect(0, 0, canvas.width, canvas.height);
//     context.fillRect(160, 90, 16, 16);
// })
// })

window.addEventListener('DOMContentLoaded', () => {
    const uInput = document.getElementById("uInput");
    const uOutput = document.getElementById("uOutput");
    const eulerInput = document.getElementById("eulerInput");
    const eulerOutput = document.getElementById("eulerOutput");

    uInput.addEventListener('input', (event) => {
        const n = parseInt(event.target.value);
        if (isNaN(n) || n <= 0) {
            uOutput.innerHTML = "U(n) will show up here!";
            return;
        }

        const uGroup = unitsGroup(n);
        uOutput.innerHTML = "U(" + n + ") = {" + uGroup.join(", ") + "}";
    })

    eulerInput.addEventListener('input', (event) => {
        const m = parseInt(event.target.value);
        if (isNaN(m) || m <= 0) {
            eulerOutput.innerHTML = "φ(n) will show up here!";
            return;
        }

        const eulerTot = eulerPhi(m);
        eulerOutput.innerHTML = eulerTot;
    })

})


function generatorFinder(G) {
    const n = G.length;
    for (const i of G) {
        const multiples = [];
        for (let j = 1; j <= G.length; j++) {
            multiples.push(i * j);
        }
        const generatorList = [];
        for (const k of multiples) {
            generatorList.push(k % n);
        }
    }
}

function leftCosetFinder(G, H, mod) {
    const leftCosetList = [];
    for (const i of G) {
        const leftCoset = [];
        for (const j of H) {
            x = (i * j) % mod;
            leftCoset.push(x);
        }
        leftCosetList.push(leftCoset);
    }
}

// permutationMultiplier(permA, permB) {
//     const finalPermutation = [];
//     for (const i of permB) {
//         const currPermutation = [];
//         iIndex = permB.indexOf(i);
//         next1 = permB.get

//     }
    
// }

function unitsGroup(n) {
    const lst = [];
    for (let k = 1; k <= n; k++) {
        if (gcd(k, n) == 1) lst.push(k);
    }
    return lst;
}

function eulerPhi(n) {
    return unitsGroup(n).length;
}

function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b); 
    while (b) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}