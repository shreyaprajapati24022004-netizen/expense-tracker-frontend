import axios from '../api/axios';

const CATEGORY_COLORS = {
  Food: 'bg-orange-500', Transport: 'bg-blue-500', Shopping: 'bg-purple-500',
  Entertainment: 'bg-pink-500', Health: 'bg-green-500', Utilities: 'bg-yellow-500',
  Education: 'bg-cyan-500', Other: 'bg-gray-500',
};

export default function ExpenseCard({ expense, onDelete }) {
  const handleDelete = async () => {
    if (window.confirm('Delete this expense?')) {
      await axios.delete(`/expenses/${expense._id}`);
      onDelete(expense._id);
    }
  };

  return (
    <div className="bg-navy-800 rounded-xl p-4 border border-slate-700 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <span className={`w-3 h-3 rounded-full ${CATEGORY_COLORS[expense.category]}`} />
        <div>
          <p className="font-medium text-white">{expense.title}</p>
          <p className="text-xs text-slate-400">
            {expense.category} • {new Date(expense.date).toLocaleDateString()}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <p className="font-bold text-red-400">-₹{expense.amount.toLocaleString()}</p>
        <button
          onClick={handleDelete}
          className="text-slate-500 hover:text-red-400 text-xs transition-colors"
        >
          ✕
        </button>
      </div>
    </div>
  );
}