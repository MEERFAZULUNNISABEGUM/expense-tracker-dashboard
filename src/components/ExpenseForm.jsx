import { useState } from "react";

function ExpenseForm({ addExpense }) {

const [name,setName]=useState("");
const [amount,setAmount]=useState("");
const [category,setCategory]=useState("Food");

const submit=(e)=>{
e.preventDefault();

if(!name || !amount) return;

addExpense({
id:Date.now(),
name,
amount:Number(amount),
category
});

setName("");
setAmount("");
};

return(

<form
className="form"
onSubmit={submit}
>

<input
value={name}
onChange={(e)=>setName(e.target.value)}
placeholder="Expense Name"
/>

<input
type="number"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
placeholder="Amount"
/>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
>

<option>Food</option>
<option>Travel</option>
<option>Shopping</option>
<option>Other</option>

</select>

<button>
Add Expense
</button>

</form>

);

}

export default ExpenseForm;