const students = [
    {
        name: "Gold", 
        score: 85 
    },
    {
        name: "Tobi", 
        score: 92
    },
    {
        name: "Ada", 
        score: 72
    },
    {
        name: "David", 
        score:48
    },
    {
        name: "Maya", 
        score: 64
    },
    {
        name: "Emmanuel", 
        score: 63
    },
    {
        name: "Jide", 
        score: 32
    },
    {
        name: "Kehinde", 
        score: 44
    }
]

const studentList = document.getElementById("studentList");
const filterInput = document.getElementById("filterInput");

const totalStudents = document.getElementById("totalStudents");
const averageScore = document.getElementById("averageScore");

function renderStudents(studentArray) {
    studentList.innerHTML = studentArray.map(student => {
        let color = "text-red-500";

        if (student.score >= 80) {
            color = "text-green-500";
        } else if (student.score >= 50) {
            color = "text-yellow-500";
        }
        return `
        <tr class="border-b opacity-0 translate-y-3 transition-all duration-500 hover:bg-gray-100">
            <td class="py-2">${student.name}</td>
            <td class="py-2 font-bold ${color}">
                ${student.score}
            </td>
        </tr>
        `;
    }).join("");

    const rows = studentList.querySelectorAll("tr");
    rows.forEach((row, index) => {
        setTimeout(() => {
            row.classList.remove("opacity-0", "translate-y-3");
        }, index * 100); 
    });
}

function calculateAverage(studentArray) {
    if (studentArray.length > 0){
       const total = studentArray.reduce((sum, student) => {
            return sum + student.score;
        }, 0);

        const avg = Math.round(total / studentArray.length);
        averageScore.textContent = avg
        totalStudents.textContent = studentArray.length; 
    }else{
        averageScore.textContent = "0";
        totalStudents.textContent = "0";
    }

    [totalStudents, averageScore].forEach(el => {
        el.classList.add("scale-110", "transition-transform", "duration-300")
    })

    setTimeout(() => {
        [totalStudents, averageScore].forEach(el => {
            el.classList.remove("scale-110")
        })
    }, 300)
    
}

filterInput.addEventListener("input", function() {
    const minScore = Number(filterInput.value); 

    const filteredStudents = students.filter(student => {
        return student.score >= minScore;
    })

    renderStudents(filteredStudents)
    calculateAverage(filteredStudents)

})

renderStudents(students)
calculateAverage(students)