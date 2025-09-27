
function findSmallest(arr){
    let smallest=arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]<smallest) {
            smallest = arr[i];
            
        }
        
    }   
return smallest;
}
console .log(findSmallest([30,45,60,7]));
//#################### function ##################
function ALphabeticallOrde(text){
return text.split("").sort().join("/")
}
console .log (ALphabeticallOrde("SURA"));

//#################### function ##################
function oddOReven(n1){
        if (n1%2===0){
            return n1+"even";}
        else {
            return n1+"odd";
        }
            
        }
        
    
console .log(oddOReven(9));
//#################### function ##################
function evennum(arr){
    let even=[];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]%2===0){
even.push(arr[i]);
        }
        }
        return even;
    }  
console .log(evennum([1,2,3,4,5,6,7,8,9,10]));
//#################### function ##################
function getabssum(arr) {
    let sum =0;
    for (let i = 0; i < arr.length; i++) {
        sum+=Math.abs(arr[i]);
    }
    return sum;
    
}
console.log(getabssum([-5, -10, -15])); 

//#################### function ##################
//#################### function ##################
//#################### function  mid ##################
function factorial(n) {
    if (n===0) {
        return 1;
        }
        
            return n * factorial(n - 1);

        }
        
    
console.log(factorial(8));
//#################### function  mid ##################
function numbersOnly(arr) {
    let num=[];
    for (let i = 0; i < arr.length; i++) {
    if ( typeof arr[i] === "Number") {
    num.push(arr[i]);
    }
        }
        return num;
    }
        
    
console.log(numbersOnly([3,6,"sura","hala",8,5]));
//#################### function  mid ##################
function addUP(n) {
    let sum=0;
for (let i = n; i >= 0; i--) {
        sum += i;
    }

    return sum;
}


console.log(addUP(8));
//#################### function  mid ##################
function minmaxlenavg(arr){
    let sum=0;
    let lowest=arr[0];
    let highest=arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]<lowest) {
            lowest =arr[i];
        }
        if (arr[i]>highest) {
            highest=arr[i];
        }sum+=arr[i];

            

    }}
            console .log(minmaxlenavg([3,9,5,99,5,3]));


//#################### function  advance ##################
function countWords(sentence) {
let words = sentence.trim().split();
return words.length;
}
console.log(countWords("I love JavaScript"));     
//#################### function  advance ##################
function multiplyByLength(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i] * arr.length);
    }
    return result;
}
console.log(multiplyByLength([4, 2, 5])); 
//#################### function  advance ##################
function doubleChar(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        result += str[i] + str[i]; 
    }
    return result;
}

console.log(doubleChar("Sura"));   

