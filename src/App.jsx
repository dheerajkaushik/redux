import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount, reset } from './store';

const App = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const buttonBase =
    'flex-grow py-3 px-5 font-semibold text-white rounded-xl transition-all duration-300 ease-in-out shadow-md hover:shadow-lg active:scale-[0.97] focus:outline-none focus:ring-4 focus:ring-opacity-40';
  const displayClasses =
    'text-8xl md:text-9xl font-extrabold text-indigo-700 tracking-tight transition-all duration-300 drop-shadow-lg';

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-800 p-4 font-sans">
      <div className="p-8 sm:p-12 max-w-lg w-full mx-auto bg-white/10 backdrop-blur-2xl rounded-3xl shadow-[0_15px_60px_-10px_rgba(0,0,0,0.7)] border border-white/20">
        
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-white mb-8 tracking-wide">
          Redux Toolkit Counter
        </h1>

        {/* Counter Display */}
        <div className="flex justify-center items-center h-48 rounded-2xl mb-10 border border-white/20 bg-white/10 backdrop-blur-sm">
          <span className={displayClasses}>{count}</span>
        </div>

        {/* Button Group */}
        <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
          <button
            className={`${buttonBase} bg-green-500 hover:bg-green-600 focus:ring-green-400`}
            onClick={() => dispatch(increment())}
          >
            +1
          </button>

          <button
            className={`${buttonBase} bg-red-500 hover:bg-red-600 focus:ring-red-400`}
            onClick={() => dispatch(decrement())}
          >
            -1
          </button>

          <button
            className={`${buttonBase} w-full bg-indigo-500 hover:bg-indigo-600 focus:ring-indigo-400 mt-2`}
            onClick={() => dispatch(incrementByAmount(10))}
          >
            Add 10
          </button>

          <button
            className={`${buttonBase} w-full bg-gray-500 hover:bg-gray-600 focus:ring-gray-400`}
            onClick={() => dispatch(reset())}
          >
            Reset
          </button>
        </div>

        {/* Footer */}
        <p className="mt-10 text-sm text-center text-gray-300 font-medium tracking-wide">
          State managed by <span className="text-indigo-400 font-semibold">Redux Toolkit</span>
        </p>
      </div>
    </div>
  );
};

export default App;
