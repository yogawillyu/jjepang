export default function Button({ children, onClick }) {
    return (
        <button
            onClick={onClick}
            className="btn px-6 py-3 rounded-xl font-medium bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg"
        >
            {children}
        </button>
    );
}
