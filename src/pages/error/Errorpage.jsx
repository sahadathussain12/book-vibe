import { Link } from "react-router-dom";

const Errorpage = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
            <div className="text-center max-w-xl">

                <h1 className="text-[120px] font-extrabold text-gray-800 leading-none">
                    404
                </h1>

                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-4">
                    Oops! Page Not Found
                </h2>

                <p className="text-gray-500 mt-4 text-lg">
                    The page you are looking for doesn’t exist or has been moved.
                </p>

                <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">

                    <Link
                        to="/"
                        className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-300"
                    >
                        Go Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="px-6 py-3 rounded-xl border border-gray-400 text-gray-700 hover:bg-gray-200 transition duration-300"
                    >
                        Go Back
                    </button>

                </div>

                <div className="mt-12">
                    <div className="w-24 h-1 bg-gray-400 mx-auto rounded-full opacity-50"></div>
                </div>

            </div>
        </div>
    );
};

export default Errorpage;