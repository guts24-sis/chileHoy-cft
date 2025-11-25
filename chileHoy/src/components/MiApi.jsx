import { useState, useEffect } from 'react';
import IndicadorCard from './IndicadorCard';

export default function MiApi({ search = '', sortType = '' }) {
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
    async function cargarDatos() {
    try {
        const eco = await fetch('https://mindicador.cl/api').then(r => r.json());

        const clima = await fetch('https://api.gael.cloud/general/public/clima').then(r => r.json());

        const lista = [
        { tipo: "Economía", nombre: "Dólar Observado", valor: eco.dolar?.valor || 945, unidad: "CLP" },
        { tipo: "Economía", nombre: "Euro",             valor: eco.euro?.valor  || 1030, unidad: "CLP" },
        { tipo: "Economía", nombre: "UF",               valor: eco.uf?.valor    || 37400, unidad: "CLP" },
        { tipo: "Economía", nombre: "UTM",              valor: eco.utm?.valor   || 65700, unidad: "CLP" },
        { tipo: "Economía", nombre: "Bitcoin",          valor: eco.bitcoin?.valor || 68000000, unidad: "CLP" },
        ];

    clima.forEach(region => {
        const estacion = region.Estacion.toLowerCase();
        let ciudad = "";

        if (estacion.includes("santiago")) {
            ciudad = "Santiago";
        }
        else if (estacion.includes("valparaíso") || estacion.includes("viña") || estacion.includes("quinta")) {
            ciudad = "Valparaíso / Viña del Mar";
        }
        else if (estacion.includes("concepción") || estacion.includes("bío bío")) {
            ciudad = "Concepción";
        }
        else if (estacion.includes("antofagasta")) {
            ciudad = "Antofagasta";
        }
        else if (estacion.includes("arica")) {
            ciudad = "Arica";
        }
        else if (estacion.includes("iquique")) {
            ciudad = "Iquique";
        }
        else if (estacion.includes("la serena") || estacion.includes("coquimbo")) {
            ciudad = "La Serena / Coquimbo";
        }
        else if (estacion.includes("rancagua") || estacion.includes("o'higgins")) {
            ciudad = "Rancagua";
        }
        else if (estacion.includes("temuco") || estacion.includes("araucanía")) {
            ciudad = "Temuco";
        }
        else if (estacion.includes("puerto montt") || estacion.includes("los lagos")) {
            ciudad = "Puerto Montt";
        }
        else if (estacion.includes("osorno")) {
            ciudad = "Osorno";
        }
        else if (estacion.includes("coyhaique") || estacion.includes("aysén")) {
            ciudad = "Coyhaique";
        }
        else if (estacion.includes("punta arenas") || estacion.includes("magallanes")) {
            ciudad = "Punta Arenas";
        }
        else if (estacion.includes("chillán")) {
            ciudad = "Chillán";
        }
        else if (estacion.includes("talca")) {
            ciudad = "Talca";
        }
        else if (estacion.includes("copiapó")) {
            ciudad = "Copiapó";
        }
        else if (estacion.includes("calama")) {
            ciudad = "Calama";
        }
        else {
            ciudad = region.Estacion.split("-")[0].split(",")[0].trim();
            ciudad = ciudad.charAt(0).toUpperCase() + ciudad.slice(1).toLowerCase();
        }

        lista.push({
            tipo: "Clima",
            nombre: ciudad,
            valor: Number(region.Temp) || 15,
            unidad: "°C"
        });
        });

        setData(lista);
        setLoading(false);

    } catch (err) {
        setData([
        { tipo: "Economía", nombre: "Dólar Observado", valor: 945.80, unidad: "CLP" },
        { tipo: "Economía", nombre: "UF",              valor: 37482.12, unidad: "CLP" },
        { tipo: "Economía", nombre: "Euro",            valor: 1032.50, unidad: "CLP" },
        { tipo: "Clima", nombre: "Santiago",            valor: 23, unidad: "°C" },
        { tipo: "Clima", nombre: "Valparaíso / Viña del Mar", valor: 19, unidad: "°C" },
        { tipo: "Clima", nombre: "Concepción",          valor: 16, unidad: "°C" },
        { tipo: "Clima", nombre: "Punta Arenas",        valor: 8,  unidad: "°C" },
        ]);
        setLoading(false);
    }
    }

    cargarDatos();
}, []);


const filtrados = data.filter(item =>
    item.nombre.toLowerCase().includes(search.toLowerCase())
);

const ordenados = [...filtrados].sort((a, b) => {
    if (sortType === "nombre") return a.nombre.localeCompare(b.nombre);
    if (sortType === "valor") return b.valor - a.valor;
    return 0;
});

if (loading) {
    return (
    <div className="text-center py-5">
        <div className="spinner-border text-primary" style={{width: "4rem", height: "4rem"}}></div>
        <h4 className="mt-3">Cargando indicadores de Chile...</h4>
    </div>
    );
}


return (
    <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-4">
    {ordenados.map((item, i) => (
        <div className="col" key={i}>
        <IndicadorCard item={item} />
        </div>
    ))}
    </div>
);
}