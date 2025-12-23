let matrix = [];
let rows = 3;
let cols = 3;

function showSpiral() {
    document.getElementById("spiral").style.display = "block";
}

function createMatrix() {
    rows = Number(document.getElementById("rows").value);
    cols = Number(document.getElementById("cols").value);

    const matrixDiv = document.getElementById("matrix");
    matrixDiv.innerHTML = "";
    matrixDiv.style.gridTemplateColumns = `repeat(${cols}, 60px)`;

    const inputText = document.getElementById("values").value.trim();
    let values = inputText ? inputText.split(/\s+/) : [];

    matrix = [];
    let index = 0;

    for (let i = 0; i < rows; i++) {
        let row = [];
        for (let j = 0; j < cols; j++) {
            const cell = document.createElement("div");
            cell.className = "cell";
            cell.textContent = values[index] !== undefined ? values[index] : index + 1;
            matrixDiv.appendChild(cell);
            row.push(cell);
            index++;
        }
        matrix.push(row);
    }

    document.getElementById("dir").textContent = "-";
    document.getElementById("output").innerHTML = "";
}

async function startSpiral() {
    let top = 0, bottom = rows - 1;
    let left = 0, right = cols - 1;

    while (top <= bottom && left <= right) {

        setDirection("➡ Right");
        for (let i = left; i <= right; i++) {
            await visit(top, i);
        }
        top++;

        setDirection("⬇ Down");
        for (let i = top; i <= bottom; i++) {
            await visit(i, right);
        }
        right--;

        if (top <= bottom) {
            setDirection("⬅ Left");
            for (let i = right; i >= left; i--) {
                await visit(bottom, i);
            }
            bottom--;
        }

        if (left <= right) {
            setDirection("⬆ Up");
            for (let i = bottom; i >= top; i--) {
                await visit(i, left);
            }
            left++;
        }
    }
}

function resetMatrix() {
    document.querySelectorAll(".cell").forEach(c => c.classList.remove("visited"));
    document.getElementById("dir").textContent = "-";
    document.getElementById("output").innerHTML = "";
}

function setDirection(text) {
    document.getElementById("dir").textContent = text;
}

function visit(r, c) {
    return new Promise(resolve => {
        setTimeout(() => {
            const cell = matrix[r][c];
            cell.classList.add("visited");

            const outputDiv = document.getElementById("output");
            const item = document.createElement("div");
            item.className = "output-item";
            item.textContent = cell.textContent;
            outputDiv.appendChild(item);

            resolve();
        }, 500);
    });
}
/* ========== DIRECTION-WISE STEP MODE ========== */

let dirSteps = [];
let dirIndex = 0;

function startDirectionalMode() {
    resetMatrix();     // clear previous traversal
    dirSteps = [];
    dirIndex = 0;

    let top = 0, bottom = rows - 1;
    let left = 0, right = cols - 1;

    while (top <= bottom && left <= right) {

        // RIGHT
        dirSteps.push({
            dir: "➡ Right",
            cells: Array.from({ length: right - left + 1 }, (_, i) => ({ r: top, c: left + i }))
        });
        top++;

        // DOWN
        dirSteps.push({
            dir: "⬇ Down",
            cells: Array.from({ length: bottom - top + 1 }, (_, i) => ({ r: top + i, c: right }))
        });
        right--;

        // LEFT
        if (top <= bottom) {
            dirSteps.push({
                dir: "⬅ Left",
                cells: Array.from({ length: right - left + 1 }, (_, i) => ({ r: bottom, c: right - i }))
            });
            bottom--;
        }

        // UP
        if (left <= right) {
            dirSteps.push({
                dir: "⬆ Up",
                cells: Array.from({ length: bottom - top + 1 }, (_, i) => ({ r: bottom - i, c: left }))
            });
            left++;
        }
    }

    alert("Directional step mode ready. Click 'Next Direction'.");
}

function nextDirection() {
    if (dirIndex >= dirSteps.length) {
        alert("Spiral traversal completed!");
        return;
    }

    const step = dirSteps[dirIndex];
    setDirection(step.dir);

    step.cells.forEach(pos => {
        const cell = matrix[pos.r][pos.c];
        cell.classList.add("visited");

        const outputDiv = document.getElementById("output");
        const item = document.createElement("div");
        item.className = "output-item";
        item.textContent = cell.textContent;
        outputDiv.appendChild(item);
    });

    dirIndex++;
}