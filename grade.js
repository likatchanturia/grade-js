// მოსწავლის შეფასება
const score = 80
let grade
if (score >= 91){
    grade = "A"
} else if (score >= 81){
    grade = "B"
}else if (score >= 71){
    grade = "C"
}else if (score >= 61){
    grade = "D"
} else if (score >= 51){
    grade = "E"
}else {
    grade = "F"
}
console.log (grade)
const status = score >= 51 ? "passed" : "not passed"
console.log (status)
let message
switch (grade){
    case "A" :
    message ="შესანიშნავია"
    break
    case "B":
    message ="ძალიან კარგი"
    break
    case "C":
    message = "კარგი"
    break
    case "D" :
    message = "ნორმალური"
    break
    case "E" :
    message = "ჩაბარებული"
    break
    default:
    message ="ჩაჭრილი"
}
console.log (message)
