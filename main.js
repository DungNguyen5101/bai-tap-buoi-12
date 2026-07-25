//bai=1
let n = 10

if(n === 0){
    console.log("Số 0")
}else if(n > 0 & n % 2 ===0) {
    console.log("Số dương chẵn")
}else if(n < 0 & n % 2 ===0) {
    console.log("Số âm chẵn")
}else if(n > 0 & n % 2 !==0){
    console.log("Số dương lẻ")
}else {
    console.log("Số âm lẻ")
}

//bai-2
let a = 0;
let b = 1;
let c = "";
let d = "hello";
let e = null;
let f = undefined;
let g = NaN;
let h = " ";

// a
if (a) {
    console.log("a là truthy");
} else {
    console.log("a là falsy");
}

// b
if (b) {
    console.log("b là truthy");
} else {
    console.log("b là falsy");
}

// c
if (c) {
    console.log("c là truthy");
} else {
    console.log("c là falsy");
}

// d
if (d) {
    console.log("d là truthy");
} else {
    console.log("d là falsy");
}

// e
if (e) {
    console.log("e là truthy");
} else {
    console.log("e là falsy");
}

// f
if (f) {
    console.log("f là truthy");
} else {
    console.log("f là falsy");
}

// g
if (g) {
    console.log("g là truthy");
} else {
    console.log("g là falsy");
}

// h
if (h) {
    console.log("h là truthy");
} else {
    console.log("h là falsy");
}

//bai-3
let diem = 8.5;

if (!diem) {
    console.log("Chưa có điểm");
}
else if (diem < 0 || diem > 10) {
    console.log("Điểm không hợp lệ");
}
else if (diem >= 9) {
    console.log("Xuất sắc");
}
else if (diem >= 7) {
    console.log("Giỏi");
}
else if (diem >= 5) {
    console.log("Trung bình");
}
else {
    console.log("Yếu");
}

//bai-4
for(let i = 1; i <= 50; i++){
    if(i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz")
    }else if(i % 3 ===0){
        console.log("Fizz")
    }else if(i % 5 ===0){
        console.log("Buzz")
    }else {
        console.log(i)
    }
}

//bai-5
let n = 17;
let isPrime = true;

if (n <= 1) {
    isPrime = false;
}

for (let i = 2; i < n; i++) {

    if (n % i === 0) {
        isPrime = false;
        break;
    }

}

if (isPrime) {
    console.log(n + " là số nguyên tố");
} else {
    console.log(n + " không phải số nguyên tố");
}