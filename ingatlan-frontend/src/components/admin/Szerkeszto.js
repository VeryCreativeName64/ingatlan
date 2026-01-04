import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Szerkeszto = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [kategoriak, setKategoriak] = useState([]);
    const [adatok, setAdatok] = useState({
        kategoria_id: '',
        leiras: '',
        ar: '',
        tehermentes: false,
        kepUrl: ''
    });

    useEffect(() => {
        // Kategóriák betöltése a legördülőhöz [cite: 11]
        axios.get('http://localhost:8000/api/kategoriak').then(res => setKategoriak(res.data));
        
        // Az adott ingatlan adatainak lekérése
        axios.get(`http://localhost:8000/api/ingatlanok`).then(res => {
            const ingatlan = res.data.find(i => i.id === parseInt(id));
            if (ingatlan) setAdatok(ingatlan);
        });
    }, [id]);

    const mentas = (e) => {
        e.preventDefault();
        // Itt küldjük vissza a módosított adatokat a backendnek
        axios.put(`http://localhost:8000/api/ingatlanok/${id}`, adatok)
            .then(() => navigate('/admin'));
    };

    return (
        <div className="container mt-4">
            <div className="card p-4 shadow-sm">
                <h4 className="mb-4">Ingatlan adatainak szerkesztése </h4>
                <form onSubmit={mentas}>
                    <div className="mb-3">
                        <label className="form-label">Kép URL [cite: 13]</label>
                        <input type="text" className="form-control" value={adatok.kepUrl} 
                            onChange={e => setAdatok({...adatok, kepUrl: e.target.value})} />
                        {adatok.kepUrl && <img src={adatok.kepUrl} alt="preview" className="mt-2" style={{width: '200px'}} />}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Kategória [cite: 11]</label>
                        <select className="form-select" value={adatok.kategoria_id}
                            onChange={e => setAdatok({...adatok, kategoria_id: e.target.value})}>
                            {kategoriak.map(k => <option key={k.id} value={k.id}>{k.kategoria_nev}</option>)}
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Leírás [cite: 13]</label>
                        <textarea className="form-control" rows="3" value={adatok.leiras}
                            onChange={e => setAdatok({...adatok, leiras: e.target.value})}></textarea>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Ár (Ft) [cite: 13]</label>
                        <input type="number" className="form-control" value={adatok.ar}
                            onChange={e => setAdatok({...adatok, ar: e.target.value})} />
                    </div>

                    <div className="mb-3 form-check">
                        <input type="checkbox" className="form-check-input" checked={adatok.tehermentes}
                            onChange={e => setAdatok({...adatok, tehermentes: e.target.checked})} />
                        <label className="form-check-label">Tehermentes [cite: 13]</label>
                    </div>

                    <button type="submit" className="btn btn-primary me-2">Mentés</button>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate('/admin')}>Vissza</button>
                </form>
            </div>
        </div>
    );
};

export default Szerkeszto;