import { PieChart, Pie, Tooltip, Cell } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

function Chart({ expenses }) {
  const data = Object.values(
    expenses.reduce((acc, curr) => {
      const amount = Number(curr.amount) || 0;

      if (!acc[curr.category]) {
        acc[curr.category] = {
          name: curr.category,
          value: 0,
        };
      }

      acc[curr.category].value += amount;
      return acc;
    }, {})
  );

  return (
    <div>
      <h2>Expense Chart</h2>

      {data.length === 0 ? (
        <p>No data to show</p>
      ) : (
        // ✅ Flex container to center the chart
        <div style={{ display: "flex", justifyContent: "center" }}>
          <PieChart width={300} height={300}>
            <Pie data={data} dataKey="value" outerRadius={100}>
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      )}
    </div>
  );
}

export default Chart;