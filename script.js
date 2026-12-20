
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
    }
    else {
        document.getElementById("muxError").innerText = "";
        document.getElementById("muxResult").innerText = "Output: " + answer;
    }
}

function runDecoder() {
    let a = document.getElementById("a").value.trim();
    let b = document.getElementById("b").value.trim();

    let error = document.getElementById("decoderError");

    if (a === "" || b === "") {
        error.innerText = "Error: Please fill both inputs.";
        return;
    }

    if ((a !== "0" && a !== "1") || (b !== "0" && b !== "1")) {
        error.innerText = "Error: Invalid input. Please enter 0 or 1 only.";
        return;
    }

    error.innerText = "";

    let outputs = decoder2to4(Number(a), Number(b));

    document.getElementById("y0").innerText = outputs[0];
    document.getElementById("y1").innerText = outputs[1];
    document.getElementById("y2").innerText = outputs[2];
    document.getElementById("y3").innerText = outputs[3];
}


let blockInfo = {
    mux: "A multiplexer (MUX) selects one input out of many and sends it to the output. The 4-to-1 MUX has four data inputs D0 to D3 and two select lines S1 and S0. The select lines decide which input reaches the output Y.",
    decoder: "A decoder changes a binary input into one active output. The 2-to-4 decoder has two inputs A and B and four outputs Y0 to Y3. Only the output with the same number as the input becomes 1, the others stay 0."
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
