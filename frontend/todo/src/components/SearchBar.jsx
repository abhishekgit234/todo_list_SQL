function SearchBar({ search, setSearch }) {

    return (
        <div className="my-7">
            <input type="text"
                placeholder="🔍 Search todos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500  text-blue-600"
            />

        </div>
    )

}
export default SearchBar