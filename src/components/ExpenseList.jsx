function ExpenseList({
expenses,
deleteExpense
}) {

return(

<div className="list">

<h3>Expenses</h3>

{
expenses.length===0
?

<p>No expenses added</p>

:

expenses.map((item)=>(

<div
key={item.id}
className="expense"
>

<p>

<b>{item.name}</b>

<br/>

₹{item.amount}

|

{item.category}

</p>

<button
onClick={()=>
deleteExpense(item.id)
}
>

Delete

</button>

</div>

))

}

</div>

);

}

export default ExpenseList;