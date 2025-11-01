interface PiezaProps {
  letra: string | null;
  indice: number;
  seleccionarPiezas: (indice: number) => void;
  moverPieza: (indice: number) => void;
  deshabilitado?: boolean;
}

const Pieza = ({ letra, indice, seleccionarPiezas, moverPieza, deshabilitado = false }: PiezaProps) => {
  const handleClick = () => {
    if (deshabilitado) return;
    
    if (letra === null) {
      moverPieza(indice);
    } else {
      seleccionarPiezas(indice);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`flex items-center justify-center border-2 ${
        letra === null 
          ? 'bg-gray-700 border-gray-600 cursor-default' 
          : 'bg-gray-600 border-gray-500 cursor-pointer hover:bg-gray-500'
      } transition-colors rounded-lg ${
        deshabilitado ? 'opacity-50 cursor-default' : ''
      }`}
    >
      {letra && (
        <img 
          src={letra} 
          alt={`Pieza ${indice}`}
          className="w-full h-full object-cover rounded-lg"
        />
      )}
    </div>
  );
};

export default Pieza;