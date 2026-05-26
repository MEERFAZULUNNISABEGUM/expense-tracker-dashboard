import {
Chart as ChartJS,
ArcElement,
Tooltip,
Legend
} from "chart.js";

import {
Pie
} from "react-chartjs-2";

ChartJS.register(
ArcElement,
Tooltip,
Legend
);

function ExpenseChart({ expenses }) {

const categories = {};

expenses.forEach((item) => {

categories[item.category] =
(categories[item.category] || 0)
+
item.amount;

});

const data = {

labels:
Object.keys(categories),

datasets:[
{

data:
Object.values(categories),

backgroundColor:[

"#3B82F6",
"#10B981",
"#F59E0B",
"#EF4444",
"#8B5CF6",
"#06B6D4"

],

borderWidth:2

}

]

};

const options={

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{

position:"top"

}

}

};

return(

<div className="chart">

<h2>
Expense Analytics
</h2>

<div className="chartBox">

<Pie
data={data}
options={options}
/>

</div>

</div>

);

}

export default ExpenseChart;