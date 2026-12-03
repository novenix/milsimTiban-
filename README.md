# Proyecto Milsim Gelsoft — Tibaná, Boyacá

Repositorio maestro de planeación táctica, diseño de modos de juego, mapas y logística para jornadas inmersivas de **Gelsoft (máx. 20 jugadores / 4 horas de juego, día y noche)**.

- **Ubicación:** Zona rural de Tibaná, Boyacá (`5.3478782, -73.3784162`, `2.108 → 2.087 m s. n. m.`, desnivel real de 21 m)
- **Página Web Interactiva 3D (Pitch del Evento):** [index.html](./index.html) *(lista para publicar en GitHub Pages en `https://novenix.github.io/milsimTiban-/` — estilos y lógica aislados en `./web/` sin alterar las carpetas de misiones)*
- **Imagen base delimitada:** [mapaDelimitado.png](./mapaDelimitado.png)
- **Prototipo de Mapa Impreso Grid-Keypad (v1):** [mapa_tactico_grilla_v1.png](./00-terreno-mapa-y-logistica/mapa_tactico_grilla_v1.png)

![Mapa Táctico Base Milsim Tibaná](./00-terreno-mapa-y-logistica/mapa_tactico_grilla_v1.png)

> **Todos los documentos `.md` incluyen ahora su propio tablero táctico ilustrado (`./img/*.png`)** con fases, rutas, zonas de peligro y leyenda Grid-Keypad listos tanto para lectura directa como para maquetar una página HTML interactiva más adelante.

---

## Estructura de Carpetas del Proyecto

### 📂 `00-terreno-mapa-y-logistica/` — Base Táctica, Mapa y Seguridad
1. [analisis-terreno-y-escala.md](./00-terreno-mapa-y-logistica/analisis-terreno-y-escala.md) — Dimensiones (~210m × 150m, ~1.6 ha), clima frío nocturno, alcance real de Gelsoft (15–22m) y las 6 micro-zonas del lote.
2. [sistema-mapa-grid-keypad.md](./00-terreno-mapa-y-logistica/sistema-mapa-grid-keypad.md) — Sistema de cuadrícula estilo *Squad* simplificado para personas no-gamers (`A1–D3` + teclado de celular `1–9` + nombres visuales) y cómo imprimirlo/plastificarlo.
3. [campamento-central-y-seguridad.md](./00-terreno-mapa-y-logistica/campamento-central-y-seguridad.md) — Validación del **Campamento Central de comida**, por qué no disparar adentro y 3 formas seguras de integrarlo en la Milsim (Zona Verde ONU, Perímetro de Alarma Externa con sirena, o Mercado Neutral), más manejo de corte de energía y linternas en la Casa Abandonada.
4. [reglas-milsim-lite-novatos.md](./00-terreno-mapa-y-logistica/reglas-milsim-lite-novatos.md) — Estructura `10 vs 10 = (5+5) vs (5+5)`, sistema de Médico con cintas de 15 seg y cronograma ideal de **4 horas (Tarde -> Cena/Campamento -> Noche)**.

---

### 📂 `01-milsim-principal-10vs10/` — Operaciones Grandes Inmersivas (45–60+ min) *(Énfasis Principal)*
1. [op-01-frente-dividido-dia.md](./01-milsim-principal-10vs10/op-01-frente-dividido-dia.md) — **Operación "Frente Dividido"**: Dos frentes simultáneos `5 vs 5` por llaves/códigos durante 30 min que convergen en un asedio total `10 vs 10` a la Casa Abandonada.
2. [op-02-apagon-nocturno.md](./01-milsim-principal-10vs10/op-02-apagon-nocturno.md) — **Operación "Protocolo Apagón (Blackout)"**: Milsim nocturna donde una escuadra sabotea nodos exteriores para **cortar realmente la energía de la Casa Abandonada** y lanzar la extracción en oscuridad con linternas.
3. [op-03-extraccion-cruzada-asimetrica.md](./01-milsim-principal-10vs10/op-03-extraccion-cruzada-asimetrica.md) — **Operación "Doble Filo"**: Ataque y defensa simultánea a ambos lados del Camino Blanco con caídas dinámicas de suministros por coordenadas Grid-Keypad.
4. [op-04-asedio-lineas-repliegue.md](./01-milsim-principal-10vs10/op-04-asedio-lineas-repliegue.md) — **Operación "Líneas de Repliegue"**: Modo tipo *Invasion/Rush* avanzando por 3 sectores encadenados (Islas de Árboles -> Camino Blanco/Bosque -> Casa Abandonada).

---

### 📂 `02-submisiones-escuadras-5vs5/` — Misiones Tácticas Cortas o Incrustadas en el 10v10 (12–20 min)
1. [mision-01-rescate-rehen-vip.md](./02-submisiones-escuadras-5vs5/mision-01-rescate-rehen-vip.md) — **Rescate de Rehén VIP** con reglas anti-ejecución injusta, límite de guardias internos y extracción "mano al hombro".
2. [mision-02-search-and-destroy-sabotaje.md](./02-submisiones-escuadras-5vs5/mision-02-search-and-destroy-sabotaje.md) — **Search & Destroy** con maletín-bomba casero (temporizador sonoro / luz intermitente) adaptado a distancias de Gelsoft.
3. [mision-03-emboscada-convoy-suministros.md](./02-submisiones-escuadras-5vs5/mision-03-emboscada-convoy-suministros.md) — **Emboscada al Convoy** escoltando una caja pesada de munición por todo el Camino Blanco en "L".
4. [mision-04-reconocimiento-y-codigos.md](./02-submisiones-escuadras-5vs5/mision-04-reconocimiento-y-codigos.md) — **Reconocimiento Fantasma**: navegación pura con el mapa impreso para hallar placas reflectivas sin ser detectados.

---

### 📂 `03-juegos-clasicos-rapidos/` — Juegos Arcade para Calentar o Cerrar (10–20 min)
1. [clasico-01-captura-la-bandera.md](./03-juegos-clasicos-rapidos/clasico-01-captura-la-bandera.md) — **Captura la Bandera** (Variante de bandera única central en el Camino Blanco y doble bandera clásica).
2. [clasico-02-battle-royale-escuadras.md](./03-juegos-clasicos-rapidos/clasico-02-battle-royale-escuadras.md) — **Battle Royale por Escuadras/Dúos** cerrando "el gas" por columnas y cuadrantes del mapa impreso.
3. [clasico-03-dominacion-y-rey-colina.md](./03-juegos-clasicos-rapidos/clasico-03-dominacion-y-rey-colina.md) — **Dominación de 3 Puntos** (Islas, Camino Blanco y Casa Abandonada).
4. [clasico-04-infeccion-nocturna.md](./03-juegos-clasicos-rapidos/clasico-04-infeccion-nocturna.md) — **Protocolo Infectado Nocturno** en la Casa Abandonada sin luz para cerrar la noche con pura adrenalina.
