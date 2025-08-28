const validPin = 1234;
const transactionData = [];

//function to get input values
function getInputValueNumber(id) {
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    const inputValueNumber = parseInt(inputFieldValue)
    return inputValueNumber;
}

//sudhu value lagbe number e convert kora lagbe na
function getInputValue(id) {
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    return inputFieldValue
}

//function to get innerText
function getInnerText(id) {
    const element = document.getElementById(id)
    const elementValue = element.innerText
    const elementValueNumber = parseInt(elementValue)
    return elementValueNumber;


}

//function to set inner text

function setInnerText (value){
  const availableBalanceElement = document.getElementById("available-balance")
  availableBalanceElement.innerText = value
}


document.getElementById('add-money-btn').addEventListener('click', function (e) {
    e.preventDefault();

    const bank = getInputValue("select-bank")
    const accountNumber = getInputValue("account-number")
    const amount = getInputValueNumber("amount-to-number")
    const pin = getInputValueNumber("pin-number")

    const availableBalance = getInnerText("available-balance")

    if (accountNumber.length < 11) {
        alert("please provide valid number")
        return;
    }

    if (pin !== validPin) {
        alert("please provide valid pin number")
        return;
    }
    const newBalance = amount + availableBalance
  
   setInnerText(newBalance)
   
   const data = {
    name:"Add Money",
    date: new Date().toLocaleTimeString()
   }

   transactionData.push(data)
})

//cash out monney feature

document.getElementById("withdraw-button").addEventListener('click', function (e) {
    e.preventDefault()

    const amountWithdraw = getInputValueNumber("amount-to-withdraw")
    const agentNumber = getInputValue('agent-number')

    const withdrawPin = getInputValueNumber('withdraw-pin')
    const availableBalance = getInnerText("available-balance")

    if (agentNumber.length < 11) {
        alert("please provide valid agent number")
        return;
    }

    if (withdrawPin !== validPin) {
        alert("please provide valid pin number")
        return;
    }
    const newBalance = availableBalance - amountWithdraw
    //console.log(bank ,accountNumber, amount ,pin);
    setInnerText(newBalance)

    const data = {
    name:"Cash Out",
    date: new Date().toLocaleTimeString()
   }

   transactionData.push(data)
})

document.getElementById("transictions-button").addEventListener('click',function(){
   const transactionContainer = document.getElementById("transaction-container") 

   transactionContainer.innerText=""

   for(const data of transactionData){
    const div =document.createElement("div")
    div.innerHTML= `                      <div class="bg-white rounded-xl p-3 flex justify-between items-center mt-3">
            <div class="flex items-center">
                <div class="border-2 p-3 rounded-full">
                     <img src="./image/wallet1.png" class="mx-auto" alt="">
                </div>
                <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>
    `
    transactionContainer.appendChild(div)
   }
})

// transfer money feature

document.getElementById("transfer-send-button").addEventListener('click', function (e) {
    e.preventDefault()

    const amountTransfer = getInputValueNumber("amount-to-transfer")
    const userAccountNumber = getInputValue('user-account-number')

    const transferPin = getInputValueNumber('transfer-pin')
    const availableBalance = getInnerText("available-balance")

    if (userAccountNumber.length < 11) {
        alert("please provide valid account number")
        return;
    }

    if (transferPin !== validPin) {
        alert("please provide valid pin number")
        return;
    }
    const newBalance = availableBalance - amountTransfer
    //console.log(bank ,accountNumber, amount ,pin);
    setInnerText(newBalance)
})


//Bonus feature

document.getElementById("bonus-send-button").addEventListener('click', function (e) {
    e.preventDefault()

    const bonusTransfer = getInputValueNumber("coupon")
  
    const availableBalance = getInnerText("available-balance")

    const newBalance = availableBalance - bonusTransfer
    //console.log(bank ,accountNumber, amount ,pin);
    setInnerText(newBalance)
})

// Pay Bill

document.getElementById('pay-button').addEventListener('click', function (e) {
    e.preventDefault();

    const payBill = getInputValue("select-pay")
    const billerAccountNumber = getInputValue("biller-account-number")
    const amountPay = getInputValueNumber("amount-to-pay")
    const payPin = getInputValueNumber("pay-bill-pin")

    const availableBalance = getInnerText("available-balance")

    if (billerAccountNumber.length < 11) {
        alert("please provide valid number")
        return;
    }

    if (payPin!== validPin) {
        alert("please provide valid pin number")
        return;
    }
    const newBalance = availableBalance - amountPay
    //console.log(bank ,accountNumber, amount ,pin);
        setInnerText(newBalance)
})



//function to toggle

function handleToggle(id){
  const forms = document.getElementsByClassName("form")

  for(const form of forms){
    form.style.display ="none"
  }

  document.getElementById(id).style.display ="block"
}

//function to toggle button
  function handleButtonToggle (id){
    
      const formButtons = document.getElementsByClassName("form-btn")

  for(const btn of formButtons){
    btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]")
    btn.classList.add("border-gray-300")
  }

  document.getElementById(id).classList.remove("border-gray-300")
  document.getElementById(id).classList.add("border-[#0874f2]" , "bg-[#0874f20d]")
  }


//toggling features

document.getElementById("add-button").addEventListener('click', function () {
  handleToggle("add-money-parent")

 handleButtonToggle("add-button")
})

document.getElementById("cash-out-button").addEventListener('click', function () {
 handleToggle("cash-out-parent")

 handleButtonToggle("cash-out-button")
})

document.getElementById("transfer-button").addEventListener('click',function(){
     handleToggle("transfer-money-parent")

     handleButtonToggle("transfer-button")


})

document.getElementById("bonus-button").addEventListener('click',function(){
     handleToggle("bonus-money-parent")

     handleButtonToggle("bonus-button")


})

document.getElementById("pay-bill-button").addEventListener('click',function(){
     handleToggle("bill-money-parent")

     handleButtonToggle("pay-bill-button")
})

document.getElementById("transictions-button").addEventListener('click',function(){
     handleToggle("transictions-money-parent")

     handleButtonToggle("transictions-button")


})

