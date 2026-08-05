import { Search, X } from "lucide-react";
import { motion } from "framer-motion";

function SearchBar({ search, setSearch }) {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="relative my-6"
        >
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 pointer-events-none">
                <Search size={18} />
            </span>
            <input 
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="glass-input text-gray-100 w-full rounded-2xl pl-11 pr-10 py-3.5 text-sm focus:ring-2 focus:ring-teal-500/50"
            />
            {search && (
                <button 
                    onClick={() => setSearch("")}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                    <X size={16} />
                </button>
            )}
        </motion.div>
    );
}

export default SearchBar;