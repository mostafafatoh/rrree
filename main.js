// let mix = [1, 2, 3, "A", "B", "C", 4];
// let start=0
// for(let e=start;e<mix.length;++e){
// if(typeof mix[e]==="string"){
//     continue;
// }

// console.log(mix[e])
// }
// // 
// let friends = ["Ahmed", "Sayed", "Ali", 1, 2, "Mahmoud", "Amany"];
// let index = 0;
// let counter = 0;
// while(index<friends.length){
// if(friends[index][counter]==="A"){
//     continue;
// }else{
// console.log(friends[index])
// }
// index++;
// }



/*window.onload = function (){
 document.querySelector("h1").style.color = "red";
 }
window.alert("hello is alert");

document.write("<h1>hello <span>page</></>");

console.log("hello from js file");

window.alert("hello.js");

document.write("<h1>heelo page</h1>")

console.error("error")

console.table(["osama","ahmed","mohame"])

console.log("hello from %cjs %cfile","color:yellow; font-size:40px;","color:red; font-size:60px;")

//video9
var myname="mostafa";

console.log("hello"+myname);
console.log(`hello${myname}`)*/


//video 10
//1-string
///2-number
////3-array->object
/////4-object
/////5-boolean
/////6-undefined
/*console.log(typeof "mostafa fattou");//1
console.log(typeof 5000);//2
console.log(typeof [10,15,12])//3
console.log(typeof ["os","as","ss"])//3
console.log(typeof {name:'mostafa' ,age:23,country:'suez',})//4
console.log(typeof true)//5
console.log(typeof false)//5
console.log(typeof undefined)//6
console.log(typeof null)

//video 10 variable

var name ="moostafa"
var age=24
console.log(name);
console.log(name);
console.log(age);
console.log(name,age);
console.log(hallo)

hallo.innerHTML = "option"

//video-11
var userName='mostafa';

console.log(userName);

video-12

let a =2; 
//const a =2;
console.log(a)

// darama scope
//var wwqq =2; yes
//let wwqq=2 no
//const wwqq=2 no



//video-14
console.log("mostafa\\\"mostafa\"");
console.log('mostafa');
console.log("mostafa\
    fattouh\
    mohamed")

    console.log("mostafa\nfattouh\nmohamed\n")


    // video-15
let a="we love";
let b="javascript";
console.log(a+b);
//or
document.write(a+" "+b)



//video-16
let a="mostafa fattouh";
let b="love";
let c="haidy";
let d="saber";
let e="mohamed";

console.log(a+" "+b+" \n"+c+" "+d+" "+e)
//or
console.log(`${a} ${b} ${c} ${d} ${e}`)

let title= 'mostafa'
let desc='love haidy so much'
let markup=`
<div class="card">
<div class="child">
<h2>${title}</h2>
<p>${desc}</p>
</div>
</div>
`;
document.write(markup);

let title='elzero',desc='elzero web school',date='25/10';
let card=`
<div class="card">
<div>
<h3>${title}</div>
<p>${desc}</p>
<span>${date}</span>
</div>
</div>
`
document.write(card.repeat(4));
var name='ali';
console.log(name);
console.log(name);
console.log(name);
console.log(name);*/


// video-19
/*console.log(+100)
console.log(+'100')
console.log(+'100.12')
console.log(+'mostafa')
console.log(+0xff)
console.log(+true)
console.log(+false)
console.log(+null)


console.log(-100)
console.log(-'100')
console.log(-'100.12')
console.log(-'mostafa')
console.log(-0xff)
console.log(-true)
console.log(-false)
console.log(-null)

console.log(Number("100"))*/

//video-20 type casting

/*let a="10"
let b=20
let c=true

console.log(a+b)
console.log(b+c)
console.log(+a+c)
console.log(+a+b+c)*/

//video-21 assigment
/*let a=10

a +=20 //a = a+20=30
a-=20 //a= a-20=10
a/=2 //a= a/2=5
console.log(a)*/

//
/*let a="-100";
let b="20";
let c=30;
let d=true;

console.log(+a * -b)//2000
console.log((++d * (++b)) + -a + ++c )//173
*/
/*
let a=1_00; 
let b=2_00.5;
let c=1e2;
let d=2.4


console.log(Math.min(a,b,+c,d))

console.log(Math.pow(a,Math.round(d)))

console.log(Math.round(2.4))
console.log(Math.trunc(2.4))
console.log(Math.floor(2.4))
console.log(parseInt(2.4))

console.log((Math.floor(b)/Math.ceil(d)).toFixed(2))
console.log(Math.round(b)/Math.ceil(d))
*/
//27 video
/*
-Access with index
--Access with charAt()
---length
----trim()
-----toUppercase()
------toLowercase()
-------Chain Methods
*/ 

/*
let thename='  ahmed  '
//Access index
console.log(thename[2])
//Access charat()
console.log(thename.charAt(2))
//length
console.log(thename.length)
//trim()
console.log(thename.trim())
//toUppercase()
console.log(thename.toUpperCase())
//toLowercase()
console.log(thename.toLowerCase())
//Chain Methods
console.log(thename.trim().charAt(2).toUpperCase())
*/

// video 28
/*
String method
- indexof(value(mand),start(opt))
--lastindexof(value(mand),start(opt) length)
---slice(start(mand),end(opt)not include end)
----repeat(times)
-----split(speartor(opt),limit (opt))
*/ 
/*let a="javascript and typescript";
//indexof()
console.log(a.indexOf("t",3));
//length
console.log(a.length)
//lastindexof()
console.log(a.lastIndexOf("t"))
//slice()
console.log(a.slice(2,8))

console.log(a.slice(-5,-2))
//repeat()
console.log(a.repeat(3))
// split
console.log(a.split())

console.log(a.split(" ",2))

console.log(a.split("",10))

console.log(a.split(""))

// video 29

let s= "elzero web school"

console.log(s.substring(2))//zero web school

console.log(s.substring(2,6))// zero 

console.log(s.substring(6,2))// zero

console.log(s.substring(-10,6))// zero

console.log(s.substring(s.length-5,s.length-3))

console.log(s.substr(2,5))

console.log(s.substr(-5,2))

console.log(s.includes("c",16))

console.log(s.startsWith("e"))

console.log(s.startsWith("e",4))

console.log(s.endsWith("s"))

console.log(s.endsWith("l"))

console.log(s.endsWith("o",6))

console.log(s.endsWith("b",10))
/// review

console.log("neymer is a best %cfootball %cplayer in the world","color:red;font-size:80px;","color:blue;font-size:40px") 
*/

/*document.write("<h1>mostafa</h1>")

document.querySelector("h1").style.color="blue";

document.querySelector("h1").style.fontsize="80px";

document.querySelector("h1").style.fontweight="blond";

document.querySelector("h1").style.textAlign="center";

document.querySelector("h1").style.fontfamily="Arial";*/

// console.log("%cmostafa %clove %chaidy","color:red;font-size:40px","color:green;font-size:40px;font-weight:bold","color:white;background-color:blue;font-size:40px")


// console.table(["mostafa","love","haidy","so","much"])

//console.log("Iam In Console");
//document.write("Iam In Page");

// console.group("groub1");
// console.log("message one");
// console.log("message two");
// console.group("child group")
// console.log("message one");
// console.log("message two");
// console.group("grand child group")
// console.log("message one");
// console.log("message two");
// console.groupEnd()
// console.groupEnd()
// console.groupEnd()
// console.group("group 2")
// console.log("message one");
// console.log("message two");
// console.groupEnd()

// let title="mostafa"
// let desc="lover"

// let card=`
// <div class="card">
// <div class="child"> 
// <h4>${title}</h4>
// <p>${desc}</p>
// <div>
// </div>
// `
// document.write(card.repeat(5))

// let title="Work",Description="work hard to achieve your dreams",Date="22/1";

// let card=`
// <div class="parent"
// <div class="cont">
// <h4>${title}</h4>
// <p>${Description}</p>
// <span>${Date}</span>
// <div></div>
// <div></div>`;

// document.write(card.repeat(4));

// //1
// let n1=10,n2=20
// console.log(n1+""+n2)

// console.log(typeof(n1+""+n2))

// console.log(`${n1}${n2}`)

// console.log(typeof`${n1}${n2}`)

// console.log(n2+"\n"+n1)

// console.log(`${n2}
// ${n1}`)

// //2
// console.log(typeof mostafa)

// console.log(mostafa.innerHTML)

// console.log("'I'm In \n\
// \\\\ \n\
// love \\\\ \"\"\" '''\n\
// ++ with ++\n\
// \\\"\"\"\\\"\"\"\n\
// \"\"javascript\"\"\`\`"

// )

// let a=20;
// let b=21;
// console.log(`_${a}_${a}${b}_${a}${b}_${a}${b}_${a}_`)

/*let a=10;
let b="20";
let c=80;

console.log(++a + +b++ + +c++ - +a++); 
console.log(++a + -b + +c++ - -a++ + +a);
console.log(--c + +b + --a * +b++ - +b * a + --a - +true)

//[++a] pre increment , [+] addition,[+b++] typecast and post increment,[+c++] typecast post increment,[+] addition,[-] subtraction,[+a++]typecast post increment 
//[++a]pre increment,[+]addition,[-b] negation typecast,[+]addition,[+c++]unary plus typecast and post increment,[-]subtraction,[-a++]unary negation and post increment,[+]addition,[+a]unary plus
//[--c]pre decrement,[+]addition,[+b]unary plus typecast,[+]addition,[--a]pre decrement,[*]multiplication,[+b++],[-]subtraction,[+b]typecast unary plus,[*]multiplication,[a+--a]addition and pre dicrement,[-]subtraction,[+true]typecast

let d="-100";
let e="20";
let f=30;
let g=true;

console.log(-d * +e)//2000
console.log(++g * ++e + ++f + -d)//173

console.log((10*20)+(15 % 3)+(190+10)-(400))//0


let w=3

console.log(w+w)
console.log(w+true+true+true)
console.log(w*w-w)
console.log(w* --w )
console.log((+true + +false + +true + +false)*w)
console.log(w**w/w-w)

let q="10"
console.log(+q + +q)
console.log(q * (true +true))
console.log(+q * +q - +q - +q - +q - +q - +q - +q - +q - +q)
console.log(Number(q)+ Number(q))
console.log(+q + --q + --q + --q + --q - --q * --q)

let poi=10
,poi2=true, poi3=true,poi4=true;
console.log(poi+ +poi2 + +poi3 + +poi4)
console.log(+poi-poi2-poi3)

console.log(1000.55557.toFixed(2))


let a=1_00;
let b=2_00.5;
let c=1e2;
let d=2.4;

console.log(Math.round(Math.min(a,b,c,d)));

console.log(Math.pow(a,Math.round(d)));

console.log(Math.round(d))
console.log(Math.floor(d))
console.log(Math.trunc(d))
console.log(Number.parseInt(d))

//b,d
console.log((Math.floor(b)/Math.ceil(d)).toFixed(2))//66.67=>string
console.log(Math.round(b)/Math.ceil(d))//67 =>number

// Examples
console.log(100_000); // 100000
console.log(100000); // 100000
console.log(5e4 + 5e4); // 100000

// Your Solutions
console.log(Math.floor(100000.3)); // 100000
console.log(Math.min(100000,100000000,10000000000,1000000000,100000000)); // 100000
console.log(10**5); // 100000
console.log(1e5); // 100000
console.log(Math.pow(10,5)); // 100000
console.log(Math.round(100000.4)); // 100000
console.log(100000.00); // 100000
console.log(parseInt("100000.20")); // 100000
console.log(Math.ceil(9999.2)); // 100000
console.log(Math.max(100000,10000,30000,12352)); // 100000

console.log(-Number.MIN_SAFE_INTEGER); // 9007199254740991

console.log(`${Number.MIX_SAFE_INTEGER}`.length); // 9007199254740991

let myVar = "100.56789 Views";

console.log(parseInt(myVar)); // 100
console.log(parseFloat(parseFloat(myVar).toFixed(2))); // 100.57

let num = 10;

console.log(Number.isInteger(num)+Number.isInteger(num)); // 2

let flt = 10.4;

console.log(Math.round(flt)); // 10
console.log(Math.floor(flt)); // 10
console.log(Math.trunc(flt)); // 10
console.log(parseInt(flt)); // 10
console.log(Math.ceil(Math.round(flt)-isNaN(flt))); // 10

console.log(Math.floor(Math.random() *4) + 0); // 0 || 1 || 2 || 3 || 4

let name1="  ahmed  "

console.log(name1.trim().charAt(2).toUpperCase())


let a="Elzero Web School"

console.log(a.charAt(2).toUpperCase() + a.slice(3,6))// Zero

console.log(a.charAt(a.length-4).toUpperCase().repeat(8))

console.log(a.split(" ",1))

console.log(`${a.substr(0,6)} ${a.substr(-6,6)}`)

let userName = "Elzero";
console.log(userName.slice(0,1).toLowerCase()); // e
console.log(userName.toLowerCase().split("",1)); // e
console.log(userName.substr(0,1).toLowerCase()); // e
console.log(userName.charAt(0).toLowerCase()); // e
console.log(userName.substring(0,1).toLowerCase()); // e
console.log(userName[0].toLowerCase().repeat(3)); // eee


let word = "Elzero";
let letterZ = "z";
let letterE = "e";
let letterO = "O";

console.log(word.includes(letterZ)); // True
console.log(`${word}${letterZ}`.includes("z")); // True
console.log(word.startsWith(letterE.toUpperCase())); // True
console.log(`${letterE}${word}`.toUpperCase().startsWith("E")); // True
console.log(word.endsWith(letterO.toLowerCase())); // True
console.log(`${word}${letterO}`.toLowerCase().endsWith("o")); // True


console.log(10=="10")
console.log(10!="10")

console.log(10==="10")
console.log(10===10)

console.log(10!=="10")
console.log(10!==10)

console.log(10>10)
console.log(10>=10)
console.log(10<10)
console.log(10<=10)

console.log(typeof "osama"===typeof "ali")

console.log(true)
console.log(!(true))

console.log(10=="10"&&10>8&&10===10)
console.log(10=="10"&&10>8&&10==="10")

console.log(10=="10"||10>8||10===10)
console.log(10=="10"||10<8||10==="10")

console.log(100 == "100"); // true
console.log(100 <= 1000); // true
console.log(110 > 100 > 10 < 20); // true
console.log(-10 == "-10"); // true
console.log(! -50 >= +"-40"); // true
console.log(! 10 <= -"-40"); // true
console.log(! "10" != 10); // true
console.log(! 20 == false); // true

let num1 = 10;
let num2 = 20;

console.log(10<20); // true
console.log(10!=20); // true
console.log(10!==20); // true
console.log(20>10); // true
console.log(!(10==20)); // true
console.log(!(10===20)); // true

let a = 20;
let b = 30;
let c = 10;

console.log(a < b && a > c || a == b); // true
console.log(a < b && a > c); // true
console.log(!(a > b) && !(a > b) && !(a < c) && !(a < c)); // true

let price= 100;
let discountamount=30;
let discount=true;
let coun=5;
let coun2=12
/*if(discount===false){
price-=discountamount;
}else if(coun>=6){
price+=discountamount;
}else if(coun2==11){
    ++price
}else{
    price+=100
}

console.log(price)

if(discount==true){
price -=discountamount
}else if(coun==5){
    if(coun2==12){
price-=discountamount+30;
    }else{
price-=discountamount+;
    }
}


let theName='mona'
let gender='female'
let age=30

gender=='female'?console.log(theName):console.log('Male')

age<20?console.log('under 20'):age>20&&age<60?console.log('age between 20 to 60'):age>60?console.log('larger than 60'):console.log('unknown')

let price=false;

console.log(`${price||1000}`)
console.log(`${price??1000}`)


let a=10;

if(a<10){
    console.log(10);
}else if(a >= 10 && a <= 40){
console.log("10 to 40");
}else if(a > 40){
console.log("> 40");
}else{
console.log("unknown");
}

a>10?console.log(10):a >= 10 &&a<=40?console.log("10 to 40"):a > 40 ?console.log("> 40"):console.log("unknown") 

let st= "Elzero web school";

if(typeof st ===typeof "34"){
    console.log("Good");
}

if(st.includes("w")==="w".includes("w")){
console.log("Good")

}
if(st!=="string"){
    console.log("Good")
}
if(st.slice(4,5)==="number".slice(5)){
    console.log("Good")
}
if(st.startsWith("E")==="ElzeroElzero".startsWith("E")){
    console.log("Good")
}

// Test Case 1
let num = 9; // "009"
num<10?console.log(`"00${num}"`):10<num&&num<100?`"0${num}"`:num>=100?console.log(`"${num}"`):console.log("")

// Test Case 2
let num = 20; // "020"
num<10?console.log(`"00${num}"`):10<num&&num<100?console.log(`"0${num}"`):num>=100?console.log(`"${num}"`):console.log("")

// Test Case 3
let num = 110; // "110"

num<10?console.log(`"00${num}"`):10<num&&num<100?console.log(`"0${num}"`):num>=100?console.log(`"${num}"`):console.log("")


let num1 = 9;
let str = "9";
let str2 = "20";

// Output
//"{num1} Is The Same Value As {str}"
if(num1==str){
console.log(num1+" Is The Same Value As "+str)
}
//"{num1} Is The Same Value As {str} But Not The Same Type"
if(num1!==str){
    console.log(`${num1} Is The Same Value As ${str} But Not The Same Type`)
}
//"{num1} Is Not The Same Value Or The Same Type As {str2}"
if(num1!==str2){
console.log(`${num1} Is Not The Same Value Or The Same Type As ${str2}`)
} if(str!==str2){
console.log(`${str} Is The Same Type As ${str2} But Not The Same Value`) 
}

//"{str} Is The Same Type As {str2} But Not The Same Value"


let num1 = 10;
let num2 = 30;
let num3 = "30";

// Needed Output
"30 Is Larger Than 10 And Type string Not The Same Type As number"
"30 Is Larger Than 10 And Value Is The Same As 30 And Type string Not The Same Type As number"
"{num3} Value And Type Is Not The Same As {num1} And Type Is Not The Same As {num2}"

if((num3>num1 && typeof num3!=typeof num1) && (num3>num1 &&  num3==num2 && typeof num3 != typeof num2) && (num3 !== num1 &&typeof num3!= typeof num2) ){
console.log(`30 Is Larger Than 10 And Type string Not The Same Type As number`)
console.log(`30 Is Larger Than 10 And Value Is The Same As 30 And Type string Not The Same Type As number`)
console.log(`${num3} Value And Type Is Not The Same As _${num1} And Type Is Not The Same As ${num2}`)
}

// Edit What You Want Here

let num1 = 11;
let num2 = 10;
let num3 = 11;
let num4 = 33;

/*
  Do Not Edit Below This Line
  Needed Output
  True 7 Times


// Condition 1

if (num1 > num2) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 2

if (num1 > num2 && num1 < num4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 3

if (num1 > num2 && num1 === num3) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 4

if ((num1 + num2) < num4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 5

if ((num1 + num3) < num4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 6

if ((num1 + num2 + num3) < num4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 7

if (num4 - (num1 + num3) + num2 === 21) {
  console.log("True");
} else {
  console.log("False");
}


let day =3;

switch(day){

    case 0:
    
    console.log("sturday");
    break;
    
    case 1:
    console.log("sunday");
    break;

    case 2:
        console.log("monday");
        break;
        case 3:
            console.log("tuesday") 
            break;

            default:
                console.log("unknown day")

}

let job="";
let salary=0;

switch(job){
case "manager":
salary=5000;
console.log(salary);
break;
case "IT":
case "support":
    salary=6000;
    console.log(salary);
    break;
    case "Developer":
    case "Designer":
    salary=7000;
    console.log(salary);
    break;
    default:
    salary=4000;
    console.log(salary);            
}

let holiday=0;
let money=0;
if(holiday==0){
    money=5000;
    console.log(`my money is ${money}`);
}else if(holiday==1 || holiday==2){
    money=3000;
    console.log(`my money is ${money}`);
}else if(holiday==3){
    money=2000;
    console.log(`my money is ${money}`);
}else if(holiday==4){
    money=1000;
    console.log(`my money is ${money}`);
}else if(holiday==5){
    money=0
    console.log(`my money is ${money}`);
}else{
    money=0;
    console.log(`my money is ${money}`);
}

//let day = "   friday  ";
// You Need To Remove Spaces And Make First Letter Capital => Friday
//day=`${day.trim().charAt(0).toUpperCase()}${day.trim().slice(1,6)}`
//console.log(day)
//let day = "Friday";
//let day = "Saturday";*/
//let day = "Sunday";
// Output => "No Appointments Available"

//let day = "Monday";
/*let day = "Thursday";
// Output => "From 10:00 AM To 5:00 PM"

let day = "Tuesday";
// Output => "From 10:00 AM To 6:00 PM"

let day = "Wednesday";
// Output => "From 10:00 AM To 7:00 PM"

let day = "World";
// Output => "Its Not A Valid Day"


switch(day)
{
    case "Friday":
    case "Sturday":
    case "Sunday":
    console.log("No Appointments Available")
    break;
    case "Monday":
    case "Thursday": 
    console.log("From 10:00 AM To 5:00 PM")
    break;
    case "Wednsday":
    console.log("From 10:00 AM To 6:00 PM")
    break;
    case "Tuesday":
    console.log("From 10:00 AM To 7:00 PM")
    break;
    default:
    console.log("Its Not A Valid Day");
}


let myfriends=["ahmed","mohamed","sayed",["marwan","ali"]]
console.log(`hello ${myfriends[0]}`)
console.log(`hello ${myfriends[1]}`)
console.log(`${myfriends[1][2]}`)
console.log(`${myfriends[3][1][1]}`)
console.log(`${myfriends[3]}`)
myfriends[2]="samy";
console.log(myfriends)
myfriends[3]="sara";
console.log(myfriends)
myfriends[3]=["sally","magdy"]
console.log(myfriends)
console.log(Array.isArray(myfriends))
let a='ali'
console.log(Array.isArray(a))

let friends=["ahmed","mohame","ali","samar"]

console.log(friends.length);

//friends[6]="gamal";
console.log(friends)

//friends[friends.length]="samy";
//console.log(friends);

friends[friends.length -1]="samy";
console.log(friends);

friends.length=2;
console.log(friends);

let friends=["ahmed","mohame","sayed","ali"]

console.log(friends);

friends.unshift("saher","stephen");

console.log(friends);


friends.push("saher","stephen");

console.log(friends);

let A=friends.shift()
console.log(friends);

console.log(`first name is ${A}`)

let b =friends.pop()

console.log(friends);


console.log(`last name is ${b}`)
*/

//43
/*let friends=["ahmed","mohamed","sayed","alaa","ahmed"]

console.log(friends);

console.log(friends.indexOf("mohamed"))

console.log(friends.indexOf("ahmed",2))

console.log(friends.lastIndexOf("ahmed"))


console.log(friends.lastIndexOf("ahmed",-2))

console.log(friends.includes("sayed"))

if(friends.indexOf("mostafa")===-1){
    console.log("not found")
}

if(friends.lastIndexOf("saher")===-1){
    console.log("not found")
}*/

//44
/*let friends=[10,"sayed","mohamed","90",1000,100,20,"10",-20,-10]

console.log(friends);
console.log(friends.sort())
console.log(friends.reverse())
console.log(friends.sort().reverse())
*/

//45
/*let friends=["ahmed","sayed","ali","osama","gamal","ameer"]

console.log(friends.slice(1,))
console.log(friends.slice(1,3))
console.log(friends.slice(-3))
console.log(friends.slice(1,-2))
console.log(friends.slice(-4,-1))
console.log(friends)
//splice
friends.splice(1,3,"layla","sara")
console.log(friends)*/

//46 
/*let friends=["ahmed","sayed","ali","hosama","gamal"]

let newfriends=["samay","sara","soha"]
let oldfriend=["mostafa","ahmed","omar","karim"]
let myfriends=friends.concat(newfriends,oldfriend,"salem",[10,20])
console.log(myfriends)
console.log(myfriends.join(" @ "))
console.log(myfriends.join("|").toUpperCase())
*/
//47
/*
let zero=0;
let counter=3;
let my=["ahmed","mazero","Elham","osama","gamal","ameer"]
console.log(my.slice(0,length-2).reverse())
console.log(my.slice(1,3).reverse())
console.log(`${my[2].slice(0,2)}${my[1].slice(2)}`)
console.log(`${my[1][4]}${my[1][5].toUpperCase()}`)
*/

/*let myFriends = ["Ahmed", "Elham", "Osama", "Gamal"];
let num = 3;

// Method 1
//myFriends.pop();
//console.log(myFriends); // ["Ahmed", "Elham", "Osama"];

// Method 2
myFriends.reverse().shift()
console.log(myFriends.reverse()); // ["Ahmed", "Elham", "Osama"];
*/

/*let friends = ["Ahmed", "Eman", "Osama", "Gamal"];

// Write Your Code Here
friends.shift()
friends.pop()
console.log(friends); // ["Eman", "Osama"]
*/
/*let arrOne = ["C", "D", "X"];
let arrTwo = ["A", "B", "Z"];
let finalArr = [];

// Write One Single Line Of Code

console.log(finalArr.concat(arrTwo.slice(2),arrOne.reverse(),"B","A")); // ["Z", "X", "D", "C", "B", "A"]*/
/*
let website = "Go";
let words = [`${website}ogle`, "Facebook", ["Elzero", "Web", "School"]];
console.log(words.reverse()[0][0]); // ZERO
*/
/*let needle = "JS";
let haystack = ["PHP", "JS", "Python"];

// Write 3 Solutions

if(haystack.includes(needle)){
    console.log("found");

}
haystack.slice(1,length)
if(haystack.lastIndexOf(needle)){
    console.log("found")
}
haystack.pop()
if(haystack.lastIndexOf(needle)){
    console.log("found")
}*/
/*
let arr1 = ["A", "C", "X"];
let arr2 = ["D", "E", "F", "Y"];
let allArrs = [];

let x =arr1.pop()
let y=arr2.pop()
let f=arr2.pop()
console.log(allArrs.concat(f,x,y).join("").toLowerCase()); // fxy
*/

/*for(let i=0;i<10;i++){
    console.log(i);
}*/

// let friends=[1,2,"ali","mohamed","salim","samar"]
// let onlyname=[];
// console.log(friends[0])
// console.log(friends[1])
// console.log(friends[2])
// console.log(friends[3])

// for(let i=0;i<friends.length;i++){
//     console.log(friends[i])
// // }
// if(typeof(friends[0]) ==='string'){
//     onlyname.push(friends[0])
// }

// if(typeof(friends[1]) ==='string'){
//     onlyname.push(friends[1])
// }

// if(typeof(friends[2]) ==='string'){
//     onlyname.push(friends[2])
// }

// if(typeof(friends[3]) ==='string'){
//     onlyname.push(friends[3])
// }
// console.log(onlyname)
/*
for(let i=0;i<friends.length;i++){
if(typeof friends[i]==='string'){
    onlyname.push(friends[i])
}
}
console.log(onlyname)*/

// let prod=["keyboard",10,"mouse",20,"pen",30,"pad","monitor"]

// let color=["red","green","black"];
// let models=[2020,2021];

// for(let i=0;i<prod.length;i++){
// console.log("#".repeat(15))
//     console.log("# "+prod[i])
// console.log("#".repeat(15))
// console.log("colors:")
// for(let j=0;j<color.length;j++){
//     console.log(`-${color[j]}`);
// }
// for(let k=0;k<models.length;k++){
//     console.log(`- ${models[k]}`)
// }
// }

// for(let i=0;i<prod.length;i++){
//    console.log(prod[i]);
//     if(prod[i]==='pen'){
//     break;
// }

// }


// for(let i=0;i<prod.length;i++){
//     if(typeof prod[i]=== "number"){
//     continue;
// }
// console.log(prod[i]);

// }


// mainloop:for(let i=0;i<prod.length;i++){
//     if(typeof prod[i]=== "number"){
//     continue;
// }
// console.log("#".repeat(15))

// console.log(prod[i]);
// nestedloop:for(let j=0;j<color.length;j++){
//     console.log(`- ${color[j]}`)
// if(color[j]==="green"){
//     break mainloop;
// }
// }
// }
// let i=0;
// for(;;){
// i+=2;
// console.log(prod[i])
// if(i===prod.length)
// {
//     break;
// }
// }
// console.log(i)


// let products=["keyboard","mouse","pen","pad","monitor","iphone"]
// let color=["red","green","blue"]

// let showcount=3;
// document.write(`<h1>show ${showcount} products</h1>`)

// for(let i=0;i<showcount;i++){
// document.write(`<div>`)
// document.write(`<h3>[${i+1}] ${products[i]}</h3>`)
// for(let j=0;j<color.length;j++){
//     document.write(`<p>${color[j]}</p>`)
// }
//     document.write(`<p>${color.join(" | ")}</p>`)
// document.write(`<div/>`)
// // }
// let index=0
// while(index<products.length){
// console.log(products[index])
// index++;
// if(index===3){
//     break;
// }
// }

// let i=0;

// while(false){
//     console.log(i);
//     i++;
// }
// console.log(i);

// do{
// console.log(i);
//     i++;
// }while(false)
//     console.log(i);

// let admins=["ahmed","osama","sayed","stop","samear"];
// let employee=["amgad","samah","ameer","oamr","othman","amany","samia"];
// let count=0;
// let num=0;
// let num2=0;
// for(;count<admins.length;count++){
// if(admins[count]==="stop"){    
// break;
// }

// }
// document.write(`<div>we have ${count}  admins</div>`)
// for(;num<admins.length;num++)
// {
//     if(admins[num]==="stop"){
//         break;
//     }

// document.write(`<hr>`)
// document.write(`<div>`)
// document.write(`<div>the admin for team ${num +1} is ${admins[num]}</div> `)
// document.write(`<h3>team members:</h3>`)
// for(let j=0;j<employee.length;j++){
// if(admins[num].charAt(0)===employee[j].charAt(0)){
// document.write(`<p> ${++num2} - ${employee[j]}<p>`);
// }

// }
// num2=0;
// document.write(`<div>`)
// }
/*let start=10;
let end = 100;
let exclude = 40;
// Output
for(let c=start;c<=end;c+=start){
    if(c===exclude){
        continue;
    }
    
    console.log(c);
} */  

// let start = 10;
// let end = 0;
// let stop = 3;

// // Output
// for(j=start;j>=stop;j--){
// if(j>=start){
//     console.log(`${start}`)
// }else{
// console.log(`${end}${start}`)
// }
// ;
// }

// // Output
// let end = 6;
// for(let start = 1;start<=end;start++){
// console.log(`${start}`);
// for(let breaker = 2;breaker<end;breaker+=breaker){
// console.log(`-- ${breaker}`);
// }
// }

// let index = 10;
// let jump = 2;

// for (;;) {
//   if(index>jump)
//     console.log(index)
// index-=jump;
// }

// let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
// let letter = "a";
// letter=letter.toUpperCase();
// let a=friends.length;
// let b=letter.indexOf(letter)
// let s=b
// for(let c=b;c<a;c++){
//     if(friends[c][b]===letter){
//         continue;
//     }
//     console.log(`${++s} ${friends[c]}`)
// }
//let start=0;
