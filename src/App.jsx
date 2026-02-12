import React, { useState } from 'react';
import './App.css';

function App() {
  const [fotoActual, setFotoActual] = useState(null);

  const misPilotos = [
    { 
      id: 1, 
      imagen: 'https://cdn-8.motorsport.com/images/mgl/0rVxlq50/s8/lewis-hamilton-ferrari-2.jpg',
      nombre: 'LEWIS CARL DAVIDSON HAMILTON', 
      escuderia: 'FERRARI', 
      historia: 'TIENE 7 CAMPEONATOS MUNDIALES DE LA FORMULA 1, ES CONSIDERADO UNO DE LOS MEJORES PILOTOS DE LA HISTORIA DE LA FORMULA 1.' 
    },
    { 
      id: 2, 
      imagen: 'https://studiofutbol.com.ec/wp-content/uploads/2025/11/max-verstappen-red-bull-racing.jpg',
      nombre: 'MAX EMILIAN VERSTAPPEN', 
      escuderia: 'RED BULL RACING', 
      historia: 'ES EL PILOTO MAS DESTACADO DE LA ACTUALIDAD, SU HABILIDAD Y VELOCIDAD LO HAN LLEVADO A SER CAMPEON MUNDIAL DE LA FORMULA 1 EN 4 OCASIONES SEGUIDAS CONVIRTIENDOSE EN UN LEGADO EN EL DEPORTE, CON UN RECORD DE 19 VICTORIAS DE 22 CARRERAS EN UNA TEMPORADA DE LA FORMULA 1.' 
    },
    { 
      id: 3, 
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTvcsfzouBoNrHCS5nbc01POdFf6oAS5DOQw&s', 
      nombre: 'CHARLES MARC HERVE PERCEVAL LECLERC', 
      escuderia: 'FERRARI', 
      historia: 'ES UN PILOTO MUY TALENTOSO DE MÓNACO, SE HA DESTACADO POR SU VELOCIDAD Y HABILIDAD EN LA FORMULA 1.' 
    },
    { 
      id: 4, 
      imagen: 'https://imagenes2.eltiempo.com/files/image_600_455/uploads/2021/09/16/614328247390e.jpeg', 
      nombre: 'JUAN PABLO MONTOYA ROLDAN', 
      escuderia: 'MCLAREN-MERCEDES', 
      historia: 'FUE UN PILOTO COLOMBIANO QUE SE DESTACO EN LA FORMULA 1, LOGRANDO VARIAS VICTORIAS Y PODIOS DURANTE SU CARRERA Y FUE UNOS DE LOS RIVALES DE MICHAEL SCHUMACHER EN SU MEJOR MOMENTO.' 
    },
    { 
      id: 5, 
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUTbrPm_6uIuQP2GRnptjMqot-EWsd9O2iIQ&s', 
      nombre: 'SERGIO MICHEL PEREZ MENDOZA', 
      escuderia: 'CADILLAC', 
      historia: 'ES UN PILOTO MEXICANO QUERIDO Y AMADO POR LATINOAMERICA QUE SE HA DESTACADO EN EL DEPORTE, CONSIDERANDOSE EL MINISTRO DE DEFENSA DE LA FORMULA 1, POR SU GRAN HABILIDAD Y TALENTO QUE DEMOSTRO EN LA PISTA YAS MARINA (ABU DHABI) EN AQUEL 2021.' 
    }, 
    { 
      id: 6, 
      imagen: 'https://fotografias.lasexta.com/clipping/cmsimages01/2025/08/30/348E3073-FA14-4BC9-941B-1E50805606DF/fernando-alonso-paises-bajos_103.jpg?crop=911,683,x56,y0&width=1200&height=900&optimize=low&format=webply', 
      nombre: 'FERNANDO ALONSO DIAZ', 
      escuderia: 'ASTON MARTIN', 
      historia: 'ES UN PILOTO ESPAÑOL MAS QUERIDO DE LA FORMULA 1, CON 2 CAMPEONATOS MUNDIALES, HABILOSO Y TALENTOSO, SE HA DESTACADO POR SU GRAN HABILIDAD EN LA PISTA Y SU DEDICACION AL DEPORTE.' 
    },
    {
      id: 7,
      imagen:'https://www.ayrton-senna-dasilva.com/wp-content/uploads/2019/08/18198686_1839559339597976_7596707507627165139_n.jpg',
      nombre:'AYRTON SENNA DA SILVA',
      escuderia:'WILLIAMS, ESCUDERIA DONDE SU CARRERA TERMINO Y FALLECIO',
      historia:'ES UN PILOTO BRASILEÑO CONSIDERADO UNO DE LOS MEJORES DE LA HISTORIA DE LA FORMULA 1, CON 3 CAMPEONATOS MUNDIALES CON APODO MAGIC SENNA, SU HABILIDAD Y TALENTO LO LLEVARON A SER UN PILOTO LEGENDARIO Y DIOS DE LA FORMULA 1, SU TRAGICA MUERTE EN EL GRAN PREMIO DE SAN MARINO EN 1994 DEJO UN LEGADO INMORTAL EN EL DEPORTE. QUE DESCANSE EN PAZ LEYENDA.'
    }
  ];

  return (
    <div className="pagina">
      <div className="cabecera">
        <h1 className="titulo-principal">Album de Pilotos</h1>
        <p>Imagenes De Los Pilotos</p>
      </div>
      
      <div className="contenedor-fotos">
        {misPilotos.map((pilo) => (
          <div key={pilo.id} className="cuadro-foto" onClick={() => setFotoActual(pilo)}>
            <img src={pilo.imagen} alt="foto" className="foto-miniatura" />
            <div className="texto-foto">
              <b>{pilo.nombre}</b>
              <p>{pilo.escuderia}</p>
            </div>
          </div>
        ))}
      </div>

      {fotoActual && (
        <div className="ventana-negra">
          <div className="cuadro-blanco">
            <h2>{fotoActual.nombre}</h2>
            <hr />
            <p><b>Equipo:</b> {fotoActual.escuderia}</p>
            <p>{fotoActual.historia}</p>
            <button className="boton-cerrar" onClick={() => setFotoActual(null)}>
              Regresar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;