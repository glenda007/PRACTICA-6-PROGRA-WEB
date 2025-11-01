import { useEjemplo } from "../store/useStoreEjemplo";

const Ranking = () => {
    const { getTopScores } = useEjemplo();
    const topScores = getTopScores();

    return (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-md mx-auto mt-6">
            <h2 className="text-2xl font-bold text-white mb-4 text-center">🏆 Ranking</h2>
            
            {topScores.length === 0 ? (
                <p className="text-gray-400 text-center">No hay puntuaciones aún</p>
            ) : (
                <div className="space-y-2">
                    {topScores.map((item, index) => (
                        <div 
                            key={`${item.name}-${item.date}`}
                            className="flex justify-between items-center bg-gray-700 p-3 rounded"
                        >
                            <div className="flex items-center space-x-3">
                                <span className={`w-6 h-6 flex items-center justify-center rounded-full ${
                                    index === 0 ? 'bg-yellow-500' : 
                                    index === 1 ? 'bg-gray-400' : 
                                    index === 2 ? 'bg-orange-600' : 'bg-gray-600'
                                } text-white text-sm font-bold`}>
                                    {index + 1}
                                </span>
                                <span className="text-white font-medium">{item.name}</span>
                            </div>
                            <div className="text-right">
                                <span className="text-green-400 font-bold">{item.score} movimientos</span>
                                <div className="text-xs text-gray-400">
                                    {new Date(item.date).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Ranking;