function addSubject(){

    let table=document.getElementById("gpaTable");

    let row=table.insertRow();

    row.innerHTML=`
    <td><input type="text" placeholder="Subject"></td>

    <td>
    <select>
        <option value="10">O</option>
        <option value="9">A+</option>
        <option value="8">A</option>
        <option value="7">B+</option>
        <option value="6">B</option>
        <option value="5">C</option>
        <option value="4">D</option>
    </select>
    </td>

    <td><input type="number" value="4"></td>
    `;
}

function calculateGPA(){

    let table=document.getElementById("gpaTable");
    let rows=table.rows;

    let totalPoints=0;
    let totalCredits=0;

    for(let i=1;i<rows.length;i++){

        let grade=parseFloat(
            rows[i].cells[1].querySelector("select").value
        );

        let credit=parseFloat(
            rows[i].cells[2].querySelector("input").value
        );

        totalPoints += grade * credit;
        totalCredits += credit;
    }

    let gpa=(totalPoints/totalCredits).toFixed(2);

    document.getElementById("gpaResult").innerHTML=
    "GPA: " + gpa;
}

function addSemester(){

    let table=document.getElementById("cgpaTable");

    let count=table.rows.length;

    let row=table.insertRow();

    row.innerHTML=`
    <td>Semester ${count}</td>
    <td><input type="number" step="0.01"></td>
    <td><input type="number"></td>
    `;
}

function calculateCGPA(){

    let table=document.getElementById("cgpaTable");
    let rows=table.rows;

    let total=0;
    let credits=0;

    for(let i=1;i<rows.length;i++){

        let gpa=parseFloat(
            rows[i].cells[1].querySelector("input").value
        ) || 0;

        let credit=parseFloat(
            rows[i].cells[2].querySelector("input").value
        ) || 0;

        total += gpa * credit;
        credits += credit;
    }

    let cgpa=(total/credits).toFixed(2);

    document.getElementById("cgpaResult").innerHTML=
    "CGPA: " + cgpa;
}