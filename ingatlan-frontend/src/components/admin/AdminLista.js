import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 

const AdminLista = () => {
    const [ingatlanok, setIngatlanok] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        frissitLista();
    }, []);

    const frissitLista = () => {
        axios.get('http://localhost:8000/api/ingatlanok')
            .then(res => setIngatlanok(res.data));
    };

    const torles = (id) => {
        if (window.confirm("Biztosan törölni szeretnéd ezt az ingatlant?")) {
            axios.delete(`http://localhost:8000/api/ingatlanok/${id}`)
                .then(() => frissitLista());
        }
    };

    return (
        <div className="container mt-4">
            <h3>Admin felület - Ingatlanok kezelése</h3>
            <table className="table table-striped align-middle mt-3">
                <thead className="table-light">
                    <tr>
                        <th>Kategória</th>
                        <th>Leírás</th>
                        <th>Tehermentes?</th>
                        <th>Ár</th>
                        <th>Kép</th>
                        <th>Feladás dátuma</th>
                        <th>Műveletek</th>
                    </tr>
                </thead>
                <tbody>
                    {ingatlanok.map(ing => (
                        <tr key={ing.id}>
                            <td><strong>{ing.kategoria?.kategoria_nev}</strong></td>
                            <td>{ing.leiras}</td>
                            <td>{ing.tehermentes ? 'igen' : 'nem'}</td>
                            <td>{Number(ing.ar).toLocaleString()} Ft</td>
                            <td>
                                <img src={ing.kepUrl} alt="ingatlan" style={{ width: '80px' }} />
                            </td>
                            <td>{ing.datum}</td>
                            <td>
                                <button className="btn btn-outline-success btn-sm me-2" onClick={() => navigate(`/szerkeszt/${ing.id}`)}>✎</button>
                                <button 
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => torles(ing.id)}
                                >
                                    🗑
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminLista;