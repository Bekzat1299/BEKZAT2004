var test = Number(prompt("Баллы за тест (0-50):"));
var homework = Number(prompt("Баллы за ДЗ (0-30):"));
var attendance = Number(prompt("Баллы за посещаемость (0-20):"));
if (
  isNaN(test) || isNaN(homework) || isNaN(attendance) ||
  test < 0 || homework < 0 || attendance < 0 ||
  test > 50 || homework > 30 || attendance > 20
) {
  console.log("Ошибка");
} else {
  var total = test + homework + attendance;
  var grade;
  if (total >= 90) {
    grade = "Отлично";
  } else if (total >= 75) {
    grade = "Хорошо";
  } else if (total >= 60) {
    grade = "Удовлетворительно";
  } else {
    grade = "Неудовлетворительно";
  }
  console.log("Общий балл:", total);
  console.log("Оценка:", grade);
}
var numbers = [5, 12, 8, 130, 44, 2, 9];
var sum = 0;
var max = numbers[0];
var min = numbers[0];
var count = 0;
for (var i = 0; i < numbers.length; i++) {
  var num = numbers[i];
  sum += num;
  if (num > max) {
    max = num;
  }
  if (num < min) {
    min = num;
  }
  if (num > 10) {
    console.log("Больше 10:", num);
    count++;
  }
}
console.log("Сумма:", sum);
console.log("Максимум:", max);
console.log("Минимум:", min);
console.log("Количество >10:", count);