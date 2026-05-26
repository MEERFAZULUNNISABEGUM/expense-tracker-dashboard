function Dashboard({ expenses }) {

const total =
expenses.reduce(
(sum,item)=>
sum+item.amount,
0
);

const highest =
expenses.length
?
Math.max(
...expenses.map(
(item)=>
item.amount
)
)
:
0;

const transactions =
expenses.length;

const currentMonth =
new Date()
.getMonth();

const monthTotal =
expenses
.filter((item)=>{

if(!item.date)
return true;

return (
new Date(
item.date
)
.getMonth()
===
currentMonth
);

})
.reduce(
(sum,item)=>
sum+item.amount,
0
);

return(

<div className="dashboard">

<div className="card">

<h3>Total</h3>

<p>
₹{total}
</p>

</div>

<div className="card">

<h3>This Month</h3>

<p>
₹{monthTotal}
</p>

</div>

<div className="card">

<h3>Highest</h3>

<p>
₹{highest}
</p>

</div>

<div className="card">

<h3>Transactions</h3>

<p>
{transactions}
</p>

</div>

</div>

);

}

export default Dashboard;