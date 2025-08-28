//log in button functionally

document.getElementById('log-in-btn').addEventListener('click', function(e){
e.preventDefault();

//Save number 
const mobileNumber = 12345678910;
const pinNumber = 1234;

//get the value  and make it parseint
const mobileNumberValue = document.getElementById('mobile-number').value;
const mobileNumberValueConverted= parseInt(mobileNumberValue)

const pinNumberValue =document.getElementById("pin-number").value
const pinNumberValueConverted= parseInt(pinNumberValue)

//console.log(mobileNumberValueConverted, pinNumberValueConverted);
if(mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber){
   // console.log ('all value matched')
   window.location.href="./home.html"
}
 else{
        console.log('invalid value')
 }
})