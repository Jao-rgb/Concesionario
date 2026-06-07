import React, { useState } from 'react';
import listaVehiculos from './data/vehiculos.json';

function App() {
  const [filtro, setFiltro] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const vehiculosFiltrados = listaVehiculos.filter((vehiculo) => {
    const coincideTipo = filtro === 'Todos' || vehiculo.tipo === filtro;
    const nombreCompleto = `${vehiculo.marca} ${vehiculo.modelo}`.toLowerCase();
    const coincideTexto = nombreCompleto.includes(busqueda.toLowerCase());
    return coincideTipo && coincideTexto;
  });
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', backgroundColor: '#f4f4f9', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#333' }}>Concesionaria Digital</h1>
        <p style={{ color: '#666' }}>Encuentra tu próximo carro o moto</p>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <button
            onClick={() => setFiltro('Todos')}
            style={{
              padding: '10px 20px', margin: '0 5px', borderRadius: '20px', border: 'none', cursor: 'pointer',
              backgroundColor: filtro === 'Todos' ? '#333' : '#e0e0e0',
              color: filtro === 'Todos' ? '#fff' : '#333',
              fontWeight: 'bold', transition: 'all 0.3s'
            }}
          >
            Todos
          </button>
          <button
            onClick={() => setFiltro('Carro')}
            style={{
              padding: '10px 20px', margin: '0 5px', borderRadius: '20px', border: 'none', cursor: 'pointer',
              backgroundColor: filtro === 'Carro' ? '#0d47a1' : '#e0e0e0',
              color: filtro === 'Carro' ? '#fff' : '#333',
              fontWeight: 'bold', transition: 'all 0.3s'
            }}
          >
            Carros
          </button>
          <button
            onClick={() => setFiltro('Moto')}
            style={{
              padding: '10px 20px', margin: '0 5px', borderRadius: '20px', border: 'none', cursor: 'pointer',
              backgroundColor: filtro === 'Moto' ? '#e65100' : '#e0e0e0',
              color: filtro === 'Moto' ? '#fff' : '#333',
              fontWeight: 'bold', transition: 'all 0.3s'
            }}
          >
            Motos
          </button>
        </div>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <input
            type="text"
            placeholder="Buscar por marca o modelo... (ej: Kia, March)"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={{
              padding: '12px 20px',
              width: '100%',
              maxWidth: '400px',
              borderRadius: '25px',
              border: '2px solid #ccc',
              fontSize: '16px',
              outline: 'none',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              transition: 'border-color 0.3s'
            }}
          />
        </div>
      </header>

      <main style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {vehiculosFiltrados.map((vehiculo) => (
          <div key={vehiculo.id} style={{
            backgroundColor: '#fff',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <img
              src={vehiculo.imagen}
              alt={`${vehiculo.marca} ${vehiculo.modelo}`}
              style={{ width: '100%', height: '180px', objectFit: 'cover' }}
            />
            <div style={{ padding: '15px' }}>
              <span style={{
                backgroundColor: vehiculo.tipo === 'Carro' ? '#e3f2fd' : '#fff3e0',
                color: vehiculo.tipo === 'Carro' ? '#0d47a1' : '#e65100',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                {vehiculo.tipo}
              </span>
              <h2 style={{ fontSize: '20px', margin: '10px 0 5px 0', color: '#222' }}>{vehiculo.marca} {vehiculo.modelo}</h2>
              <p style={{ color: '#777', margin: '0 0 10px 0', fontSize: '14px' }}>Año: {vehiculo.anio} | {vehiculo.kilometraje.toLocaleString()} km</p>
              <h3 style={{ color: '#2e7d32', margin: '0 0 10px 0' }}>
                ${vehiculo.precio.toLocaleString('es-CO')} COP
              </h3>
              <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.4' }}>{vehiculo.descripcion}</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;