import { motion } from "framer-motion";
import { ListTodo, CheckCircle2, Clock, AlertCircle } from "lucide-react";

function TodoStats({ todos }) {
    const totalTodo = todos.length;
    const completedTodos = todos.filter((todo) => todo.completed).length;
    const pendingTodos = todos.filter((todo) => !todo.completed).length;
    const important = todos.filter((todo) => todo.is_pinned).length;

    const completionPercentage = totalTodo > 0 ? Math.round((completedTodos / totalTodo) * 100) : 0;

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 14 } }
    };

    const statsData = [
        {
            title: "Total Tasks",
            value: totalTodo,
            icon: <ListTodo className="text-blue-400" size={18} />,
            colorClass: "border-l-4 border-blue-500/50 bg-blue-500/5",
            textColor: "text-blue-400"
        },
        {
            title: "Completed",
            value: completedTodos,
            icon: <CheckCircle2 className="text-emerald-400" size={18} />,
            colorClass: "border-l-4 border-emerald-500/50 bg-emerald-500/5",
            textColor: "text-emerald-400"
        },
        {
            title: "Pending",
            value: pendingTodos,
            icon: <Clock className="text-amber-400" size={18} />,
            colorClass: "border-l-4 border-amber-500/50 bg-amber-500/5",
            textColor: "text-amber-400"
        },
        {
            title: "Important",
            value: important,
            icon: <AlertCircle className="text-rose-400" size={18} />,
            colorClass: "border-l-4 border-rose-500/50 bg-rose-500/5",
            textColor: "text-rose-400"
        }
    ];

    return (
        <div className="my-6">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
                {statsData.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        variants={cardVariants}
                        className={`glass-panel p-4.5 rounded-2xl flex flex-col justify-between ${stat.colorClass} relative overflow-hidden group`}
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                {stat.title}
                            </span>
                            <div className="p-1.5 rounded-lg bg-white/5 border border-white/5 group-hover:scale-110 transition-transform duration-300">
                                {stat.icon}
                            </div>
                        </div>
                        <p className={`text-3xl font-bold tracking-tight mt-1 ${stat.textColor}`}>
                            {stat.value}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

            {/* Task Completion Progress Bar */}
            <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-5 p-4.5 glass-panel rounded-2xl"
            >
                <div className="flex justify-between items-center text-xs text-gray-400 mb-2 font-medium">
                    <span className="tracking-wide">Task Completion Progress</span>
                    <span className="text-teal-400 font-bold">{completionPercentage}%</span>
                </div>
                <div className="w-full bg-white/5 rounded-full h-2 border border-white/5 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${completionPercentage}%` }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                        className="bg-linear-to-r from-teal-400 via-cyan-500 to-emerald-400 h-full rounded-full"
                    />
                </div>
            </motion.div>
        </div>
    );
}

export default TodoStats;