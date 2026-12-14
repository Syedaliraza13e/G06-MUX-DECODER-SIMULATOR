
function mux4to1(D0, D1, D2, D3, S1, S0) {
    let select = S1 * 2 + S0;

    if (select === 0) {
        return D0;
    }
    else if (select === 1) {
        return D1;
    }
    else if (select === 2) {
        return D2;
    }
    else {
        return D3;
    }
}

console.log(mux4to1(1, 0, 0, 0, 0, 0));
console.log(mux4to1(0, 1, 0, 0, 0, 1));
console.log(mux4to1(0, 0, 1, 0, 1, 0));
console.log(mux4to1(1, 1, 0, 1, 1, 0));

function decoder2to4(A, B) {
    let select = A * 2 + B;
    let outputs = [0, 0, 0, 0];
    outputs[select] = 1;
    return outputs;
}

console.log(decoder2to4(0, 0));
console.log(decoder2to4(0, 1));
console.log(decoder2to4(1, 0));
console.log(decoder2to4(1, 1));

function muxWithCheck(d0, d1, d2, d3, s1, s0) {
    let names = ["D0", "D1", "D2", "D3", "S1", "S0"];
    let values = [d0, d1, d2, d3, s1, s0];

    for (let i = 0; i < values.length; i++) {
        let text = String(values[i]).trim();

        if (text === "") {
            return "Error: " + names[i] + " is empty. Please enter 0 or 1 only";
        }

        if (text !== "0" && text !== "1") {
            return "Error: " + names[i] + " is invalid. Please enter 0 or 1 only";
        }
    }

    return mux4to1(Number(d0), Number(d1), Number(d2), Number(d3), Number(s1), Number(s0));
}

console.log(muxWithCheck("1", "0", "1", "0", "1", "0"));
console.log(muxWithCheck("1", "", "1", "0", "1", "0"));
console.log(muxWithCheck("1", "0", "5", "0", "1", "0"));
console.log(muxWithCheck("1", "0", "abc", "0", "1", "0"));

function runMux() {
    let d0 = document.getElementById("d0").value;
    let d1 = document.getElementById("d1").value;
    let d2 = document.getElementById("d2").value;
    let d3 = document.getElementById("d3").value;
    let s1 = document.getElementById("s1").value;
    let s0 = document.getElementById("s0").value;

    let answer = muxWithCheck(d0, d1, d2, d3, s1, s0);

    document.getElementById("muxResult").innerText = "Output: " + answer;
}
function decoderWithCheck(a, b) {
    let names = ["A", "B"];
    let values = [a, b];

    for (let i = 0; i < values.length; i++) {
        let text = String(values[i]).trim();

        if (text === "") {
            return "Error: " + names[i] + " is empty. Please enter 0 or 1 only";
        }
        if (text !== "0" && text !== "1") {
            return "Error: " + names[i] + " is invalid. Please enter 0 or 1 only";
        }
    }

    return decoder2to4(Number(a), Number(b));
}

function runDecoder() {
    let a = document.getElementById("a").value;
    let b = document.getElementById("b").value;

    let result = decoderWithCheck(a, b);
    let message = document.getElementById("decoderError");

    if (typeof result === "string") {
        message.innerText = result;
        for (let i = 0; i < 4; i++) {
            document.getElementById("y" + i).innerText = "0";
        }
        return;
    }

    message.innerText = "";
    for (let i = 0; i < 4; i++) {
        document.getElementById("y" + i).innerText = result[i];
    }
}

let decoderTable = [
    [0, 0, 1, 0, 0, 0],
    [0, 1, 0, 1, 0, 0],
    [1, 0, 0, 0, 1, 0],
    [1, 1, 0, 0, 0, 1]
];

let muxTable = [
    [0, 0, "D0"],
    [0, 1, "D1"],
    [1, 0, "D2"],
    [1, 1, "D3"]
];

function checkBinary(names, values) {
    for (let i = 0; i < values.length; i++) {
        let text = String(values[i]).trim();

        if (text === "") {
            return "Error: " + names[i] + " is empty. Please enter 0 or 1 only";
        }
        if (text !== "0" && text !== "1") {
            return "Error: " + names[i] + " is invalid. Please enter 0 or 1 only";
        }
    }
    return "";
}

function getDecoderRow(a, b) {
    let error = checkBinary(["A", "B"], [a, b]);
    if (error !== "") {
        return error;
    }
    return Number(a) * 2 + Number(b);
}

function getMuxRow(s1, s0) {
    let error = checkBinary(["S1", "S0"], [s1, s0]);
    if (error !== "") {
        return error;
    }
    return Number(s1) * 2 + Number(s0);
}

console.log(getDecoderRow("0", "1"));
console.log(getMuxRow("1", "0"));
console.log(getDecoderRow("", "1"));
