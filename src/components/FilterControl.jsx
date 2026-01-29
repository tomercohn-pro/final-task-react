export default function FilterControl({ filter, setFilter }) {
    return (
        <div className="filter-control">
            <button 
                className={filter === 'all' ? 'active' : ''} 
                onClick={() => setFilter('all')}
            >
                הכל
            </button>
            <button 
                className={filter === 'active' ? 'active' : ''} 
                onClick={() => setFilter('active')}
            >
                פעיל
            </button>
            <button 
                className={filter === 'completed' ? 'active' : ''} 
                onClick={() => setFilter('completed')}
            >
                הושלם
            </button>
        </div>
    );
}