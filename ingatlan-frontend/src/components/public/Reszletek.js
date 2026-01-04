import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Reszletek = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [ingatlan, setIngatlan] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:8000/api/ingatlanok`)
            .then(res => {
                
                const talalat = res.data.find(i => i.id === parseInt(id));
                setIngatlan(talalat);
            })
            .catch(err => console.error("Hiba az adatok lekérésekor", err));
    }, [id]);

    if (!ingatlan) return <div className="container mt-5">Betöltés...</div>;

    return (
        <div className="container mt-4">
            <div className="card shadow-lg overflow-hidden">
                <div className="row g-0">
                    <div className="col-md-6">
                        <img src={ingatlan.kepUrl} className="img-fluid h-100" alt="ingatlan" style={{objectFit: 'cover'}} />
                    </div>
                    <div className="col-md-6 p-4">
                        <h2 className="text-primary mb-3">{ingatlan.kategoria?.kategoria_nev}</h2>
                        <p className="lead">{ingatlan.leiras}</p>
                        <hr />
                        <div className="mb-3">
                            <span className="badge bg-info text-dark me-2 p-2">
                                Ár: {Number(ingatlan.ar).toLocaleString()} Ft
                            </span>
                            <span className={`badge p-2 ${ingatlan.tehermentes ? 'bg-success' : 'bg-warning text-dark'}`}>
                                {ingatlan.tehermentes ? 'Tehermentes' : 'Teherrel terhelt'}
                            </span>
                        </div>
                        <p className="text-muted small">Hirdetés dátuma: {new Date(ingatlan.datum).toLocaleDateString()}</p>
                        <button className="btn btn-secondary mt-3" onClick={() => navigate('/')}>
                            Vissza a listához
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reszletek;