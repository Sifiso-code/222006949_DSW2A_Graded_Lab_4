document.getElementById('compare-btn').addEventListener('click', function() {
    const expectedText = document.getElementById('expected').value;
    const actualText = document.getElementById('actual').value;
    const resultList = document.getElementById('result');
  
    resultList.innerHTML = "";
    resultList.className = "";

    if (!expectedText.trim() || !actualText.trim()) {
        alert("Please enter text in both areas.");
        return;
    }

    const expectedLines = expectedText.split('\n');
    const actualLines = actualText.split('\n');
    let differencesFound = false;

    const maxLines = Math.max(expectedLines.length, actualLines.length);
    
    for (let i = 0; i < maxLines; i++) {
        if (expectedLines[i] !== actualLines[i]) {
            differencesFound = true;
            const li = document.createElement('li');
            // Format matching the provided screenshot [cite: 93-98]
            li.innerHTML = `Line ${i + 1}:<br> &lt; ${expectedLines[i] || ""}<br> &gt; ${actualLines[i] || ""}`;
            resultList.appendChild(li);
        }
    }

    if (expectedLines.length !== actualLines.length) {
        differencesFound = true;
        const lengthLi = document.createElement('li');
        lengthLi.textContent = `Lengths differ: < ${expectedLines.length}, > ${actualLines.length}`;
        resultList.appendChild(lengthLi);
    }

    if (differencesFound) {
        resultList.classList.add('change');
        const header = document.createElement('p');
        header.textContent = "Texts are different";
        resultList.prepend(header);
    } else {
        resultList.classList.add('nochange');
        const li = document.createElement('li');
        li.textContent = "No differences found";
        resultList.appendChild(li);
    }
});

document.getElementById('clear-btn').addEventListener('click', function() {
    document.getElementById('expected').value = "";
    document.getElementById('actual').value = "";
    const resultList = document.getElementById('result');
    resultList.innerHTML = "";
    resultList.className = "";
});