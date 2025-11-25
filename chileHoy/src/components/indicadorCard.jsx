const IndicadorCard = ({ item }) => {
const bg = item.tipo === "clima" ? "info" : item.tipo === "moneda" ? "success" : "warning";

return (
    <div className="card h-100 shadow-sm border-0">
    <div className="card-header bg-transparent border-0 text-center">
        <h5 className="mb-0">{item.nombre}</h5>
    </div>
    <div className="card-body text-center py-4">
        <h2 className="display-5 fw-bold">
        {item.valor.toLocaleString('es-CL')}
        <small className="text-muted fs-5"> {item.unidad}</small>
        </h2>
    </div>
    <div className="card-footer bg-transparent border-0 text-center">
        <span className={`badge bg-${bg} fs-6`}>{item.tipo.toUpperCase()}</span>
    </div>
    </div>
);
};

export default IndicadorCard;