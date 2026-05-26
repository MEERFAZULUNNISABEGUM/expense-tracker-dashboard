import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import "./styles/style.css";
import Dashboard from "./components/Dashboard";
import ExpenseChart from "./components/ExpenseChart";

function App() {

const [expenses,setExpenses]=useState(()=>{

const saved=
localStorage.getItem("expenses");

return saved
? JSON.parse(saved)
: [];

});

const [search,setSearch]=useState("");

useEffect(()=>{

localStorage.setItem(
"expenses",
JSON.stringify(expenses)
);

},[expenses]);

const addExpense=(expense)=>{

setExpenses([
...expenses,
expense
]);

};

const deleteExpense=(id)=>{

setExpenses(
expenses.filter(
(item)=>
item.id!==id
)
);

};

const filteredExpenses=
expenses.filter(
(item)=>
item.name
.toLowerCase()
.includes(
search.toLowerCase()
)
);

return(

<div className="container">

<div className="header">

<h1>Expense Tracker Dashboard 💰</h1>

<p>
Track and manage expenses
</p>

</div>

<ExpenseForm
addExpense={addExpense}
/>

<input
type="text"
placeholder="Search Expense..."
value={search}
onChange={(e)=>
setSearch(e.target.value)
}
/>

<Dashboard
expenses={expenses}
/>

<Summary
expenses={expenses}
/>

<ExpenseList
expenses={filteredExpenses}
deleteExpense={deleteExpense}
/>

<ExpenseChart
expenses={expenses}
/>

</div>

);

}

export default App;