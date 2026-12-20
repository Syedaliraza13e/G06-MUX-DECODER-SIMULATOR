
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

function decoder2to4(A, B) {
    let select = A * 2 + B;
    let outputs = [0, 0, 0, 0];
    outputs[select] = 1;
    return outputs;
}

function muxWithCheck(d0, d1, d2, d3, s1, s0) {
    let names = ["D0", "D1", "D2", "D3", "S1", "S0"];
    let values = [d0, d1, d2, d3, s1, s0];

    for (let i = 0; i < values.length; i++) {
        let text = String(values[i]).trim();

        if (text === "") {
            return "Error: " + names[i] + " is empty. Please enter 0 or 1.";
        }

        if (text !== "0" && text !== "1") {
            return "Error: " + names[i] + " is invalid. Please enter 0 or 1.";
        }
    }

    return mux4to1(
        Number(d0), Number(d1), Number(d2),
        Number(d3), Number(s1), Number(s0)
    );
}

function runMux() {
    let d0 = document.getElementById("d0").value;
    let d1 = document.getElementById("d1").value;
    let d2 = document.getElementById("d2").value;
    let d3 = document.getElementById("d3").value;
    let s1 = document.getElementById("s1").value;
    let s0 = document.getElementById("s0").value;

    let answer = muxWithCheck(d0, d1, d2, d3, s1, s0);

    if (String(answer).startsWith("Error:")) {
        document.getElementById("muxError").innerText = answer;
        document.getElementById("muxResult").innerText = "Result will appear here.";
        clearRows("mux");
    }
    else {
        document.getElementById("muxError").innerText = "";
        document.getElementById("muxResult").innerText = "Output: " + answer;
        showRow("mux", getMuxRow(s1, s0));
    }
}

function runDecoder() {
    let a = document.getElementById("a").value.trim();
    let b = document.getElementById("b").value.trim();

    let error = document.getElementById("decoderError");

    if (a === "" || b === "") {
        error.innerText = "Error: Please fill both inputs.";
        clearRows("dec");
        return;
    }

    if ((a !== "0" && a !== "1") || (b !== "0" && b !== "1")) {
        error.innerText = "Error: Invalid input. Please enter 0 or 1 only.";
        clearRows("dec");
        return;
    }

    error.innerText = "";

    let outputs = decoder2to4(Number(a), Number(b));

    document.getElementById("y0").innerText = outputs[0];
    document.getElementById("y1").innerText = outputs[1];
    document.getElementById("y2").innerText = outputs[2];
    document.getElementById("y3").innerText = outputs[3];
    showRow("dec", getDecoderRow(a, b));
}


let blockInfo = {
    mux: "A multiplexer is a data selector. It has four inputs (D0 to D3) and one output Y. Two select lines (S1 and S0) choose which input goes to the output.",
   decoder: "A decoder turns a binary number into one active output. It has two inputs (A and B) and four outputs (Y0 to Y3). Only the output that matches the input number becomes 1, the others stay 0."
};

function getBlockInfo(name) {
    let key = String(name).trim().toLowerCase();

    if (key === "") {
        return "Error: block name is empty. Please choose mux or decoder";
    }
    if (key !== "mux" && key !== "decoder") {
        return "Error: block name is invalid. Please choose mux or decoder";
    }
    return blockInfo[key];
}

console.log(getBlockInfo("mux"));
console.log(getBlockInfo("decoder"));
console.log(getBlockInfo(""));
console.log(getBlockInfo("adder"));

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

function clearRows(prefix) {
    for (let i = 0; i < 4; i++) {
        let row = document.getElementById(prefix + "-row-" + i);
        if (row) {
            row.classList.remove("highlight");
        }
    }
}

function showRow(prefix, rowNumber) {
    clearRows(prefix);
    let row = document.getElementById(prefix + "-row-" + rowNumber);
    if (row) {
        row.classList.add("highlight");
    }
}
