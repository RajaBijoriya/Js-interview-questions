//Welcome to JSCompile. Click on Run Code to get started.

// pallindrone

// let num = 1111;
// let num1 = num;
// let val = 0;
// while(num1){
//   let rem = num1%10;
//   val = (val*10)+rem;
 
//   num1 = Math.floor(num1/10);
// }
// if(num==val){
//     console.log("Pallindrone");
// }
// else{
//     console.log("Not Pallindrone");
// }


// prime number
// let num = 10;
//
// for(let i=2; i<=10; i++){
//     let j=0;
//    for(j=2; j<i; j++){
//       if(i%j==0){
//        break;
//       }
//    }
//     if(i==j){
//      console.log(i);
//     }
// }

// perfect number

// let num = 28;
// let sum = 0;
// for(let i=0; i<num; i++){
// if(num%i==0){
// sum = sum+i;
// }
// }
// if(num==sum){
//   console.log("Perfect");
// }
// else{
//   console.log("Not Perfect");
// }
//

// armstrong number

// let arm = 153;
// let num = arm;
// let count = 0;
// while(num){
//     count++;
//     num =  Math.floor(num / 10);
// }

// let n = count;
// let h = 0;
// let sum = 0;
// while(n){
//     let sum1 = 0; 
//     h = count;
//     let rem = arm % 10;
//     arm = Math.floor(arm/10);
//     while(h){
//         sum1 = sum1*rem;
//         h--;  
//     }
//     sum = sum+sum1;
//     n--;

// }
// if(sum==arm){
//     console.log("Its a Armstrong ");
// }else{
//     console.log("Not a Armstrong");
// }


//swapping without third variable
// let a = 10;
// let b = 20;

// a = a+b;
// b = a-b;
// a = a-b;
// console.log("a ==",a);
// console.log("b ==",b);


// with third variable 
// let a = 10;
// let b = 20;


// let c = a;
//     a = b;
//     b = c;

// console.log("a==", a);
// console.log("b==", b);


// print event number from 1 to 50;
// for(let i=1; i<=50; i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }

// print odd number
// for(let i=1; i<=50; i++){
//     if(i%2!=0){
//         console.log(i);
//     }
// }


// sum from event from 1 to 30
// let sum = 0;
// for(let i=1; i<=50; i++){
//     if(i%2==0){
//         sum = sum+i;
//     }
// }
// console.log(sum);

// sum of odd form 1 to 40
// let sum = 0;
// for(let i=1; i<=50; i++){
//     if(i%2!=0){
//         sum = sum+i;
//     }
// }
// console.log(sum);

// sum of odd form 1 to 40
// let sum = 0;
// for(let i=1; i<=50; i++){
//     if(i%2!=0){
//         sum = sum+(i*i);
//     }
// }
// console.log(sum);
// 13.print the Fibonacci number  0 1 1 2 3 5 8 

// let a = 0;
// let b = 1;

// console.log(a);
// console.log(b);
// for(let i = 0; i<20; i++){
//     c = a+b;
//     a = b;
//     b = c;
//     console.log(c);
// }



// for(let i=1; i<=5; i++){
//     let line = "";
//     for(let j=1; j<=i; j++){
//        line = line+"* ";
//     }
//     console.log(line);
   
// }
// *
// * *
// * * *
// * * * *
// * * * * *

// for(let i=5; i>=1; i--){
//     let line = "";
//     for(let j=1; j<=i; j++){
//         line = line+"* ";
//     }
//     console.log(line);
// }
// * * * * * 
// * * * *
// * * *
// * *
// *


// for(let i=1; i<=5; i++){
//     let line = "";
//     for(j=1; j<=i; j++){
//         line = line+"*";
//     }
    
//     console.log(" ",line);
// }


// let a = 1;
// for(let i=1; i<=5; i++){
//     let line = "";
//     for(let j=1; j<=i; j++){
//          line = line+`${a}`;
//          a++;
         
//     }
//     console.log(line);

// }
// 1;
// 23;
// 456;
// 78910;
// 1112131415;

// let a = 65;
// for(let i=1; i<=5; i++){
//     let line = "";
//     for(let j=1; j<=i; j++){
//          line = line+String.fromCharCode(a);
//          a++;

//     }
//     console.log(line);
// }
// A;
// BC;
// DEF;
// GHIJ;
// KLMNO;

// let arr = [1,1,2,2,3,3,4,5,6,6];
// let arr2 = [];
// for(let i=0; i<arr.length; i++){
//     for(let j=i+1; j<arr.length; j++){
//         if(arr[i] == arr[j]){
//             arr2.push(arr[i]);
//         }
//     }
// }
// for(let i=0; i<arr2.length; i++){
//     console.log(arr2[i]);
// }


// let arr = [2,3,4,5,6,7,8,0];
// let start = 0;
// let end = arr.length - 1;
// while(start<=end){
//      let temp = arr[start];
//      arr[start] = arr[end];
//      arr[end] = temp;

//      start++;
//      end--;
     
// }
// for(let i=0; i<arr.length; i++){
//     console.log(arr[i]);
// }

// let arr = [4,2,1,0,5,2,99,88];

// for(let i=0; i<arr.length; i++){
//     for(let j=i+1; j<arr.length; j++){
//         if(arr[i]<=arr[j]) {
//             let temp = arr[i];
//             arr[i] = arr[j];
//             arr[j] = temp;
//         }
//     }
// }
// for(let i=0; i<arr.length; i++){
//     console.log(arr[i]);
// }


let arr = [4, 2, 1, 0, 5, 2, 99, 88];

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] >= arr[j]) {
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
  }
}
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}