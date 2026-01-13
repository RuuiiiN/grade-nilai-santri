document.getElementById('NilaiSantriForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const grade = parseFloat(document.getElementById('grade').value);
    
    if (grade >= 0 && grade <= 100) {
        const category = getGradeCategory(grade);
        
        document.getElementById('result').innerHTML = `
            <p>Nilai Santri: <strong>${grade.toFixed(2)}</strong></p>
            <p>Kategori: <strong>${category}</strong></p>
        `;
    } else {
        document.getElementById('result').innerHTML = '<p>Masukkan nilai yang valid (0-100).</p>';
    }
})

function getGradeCategory(grade) {
    if (grade >= 90) {
        return 'A';
    } else if (grade >= 80) {
        return 'B';
    } else if (grade >= 70) {
        return 'C';
    } else if (grade >= 60) {
        return 'D';
    } else if (grade >= 50) {
        return 'E';
    } else {
        return 'F';
    }
}