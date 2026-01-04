import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';



const IngatlanLista = () => {
    
    const navigate = useNavigate(); 
    
    const [ingatlanok, setIngatlanok] = useState([]);
    const [kategoriak, setKategoriak] = useState([]);
    const [szurtKategoria, setSzurtKategoria] = useState('');

    useEffect(() => {
        axios.get('http://localhost:8000/api/kategoriak')
            .then(res => setKategoriak(res.data));

        axios.get('http://localhost:8000/api/ingatlanok')
            .then(res => setIngatlanok(res.data));
    }, []);

    return (
        <div className="container mt-4">
            <h2 className="mb-3">Válassz típust! </h2>
            <div className="row mb-5">
                <div className="col-md-12">
                    <select 
                        className="form-select" 
                        value={szurtKategoria}
                        onChange={(e) => setSzurtKategoria(e.target.value)}
                    >
                        <option value="">Összes listázása </option>
                        {kategoriak.map(kat => (
                            <option key={kat.id} value={kat.id}>{kat.kategoria_nev}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="row">
                {ingatlanok
                    .filter(ing => szurtKategoria === '' || ing.kategoria_id === parseInt(szurtKategoria))
                    .map(ing => (
                        <div key={ing.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                            <div className="card h-100 shadow-sm border-secondary-subtle">
                                <img 
                                    src={ing.kepUrl} 
                                    className="card-img-top" 
                                    alt={ing.kategoria?.kategoria_nev} 
                                    style={{ height: '180px', objectFit: 'cover' }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title fw-bold text-dark">{ing.kategoria?.kategoria_nev}</h5>
                                    <p className="card-text text-muted" style={{ fontSize: '0.9rem' }}>{ing.leiras}</p>
                                    <p className="mb-1"><strong>Ár:</strong> {Number(ing.ar).toLocaleString()} Ft</p>
                                    <p className="mb-3">Tehermentes: {ing.tehermentes ? 'Igen' : 'Nem'}</p>
                                    <button className="btn btn-primary w-100" onClick={() => navigate(`/ingatlan/${ing.id}`)}>Megnézem </button>
                                </div>
                            </div>
                        </div>
                    ))}
            </div>
            <footer className="mt-5 pt-3 border-top text-muted">
                <p>Készítette: Marek Bendegúz</p>
            </footer>
        </div>
    );
};

export default IngatlanLista;