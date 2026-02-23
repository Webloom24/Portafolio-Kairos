# KAIROS – Escuela de Defensa Personal y Bienestar

Sitio web de pre-lanzamiento para KAIROS, escuela de defensa personal y bienestar integral con sede en Bucaramanga, Colombia. Apertura estimada: primer semestre 2027.

## Descripción

Portfolio de 4 páginas estático que presenta el proyecto KAIROS antes de su apertura oficial, con formulario de lista de espera, presentación de programas y sección de contacto.

## Tecnologías

- HTML5 semántico
- CSS3 (Custom Properties, Grid, Flexbox)
- JavaScript vanilla (sin frameworks)
- Fuentes: Montserrat + Inter (Google Fonts)

## Estructura del proyecto

```
portafolio-kairos/
├── index.html                     # Página principal (inicio)
├── favicon.ico                    # Favicon principal
├── apple-touch-icon.png           # Icono para dispositivos Apple
├── README.md
├── assets/
│   ├── css/
│   │   ├── styles.css             # Estilos principales y design tokens
│   │   └── responsive.css        # Media queries y estilos responsivos
│   ├── js/
│   │   ├── navigation.js          # Menú móvil, drawer, header sticky
│   │   └── main.js                # Animaciones scroll, toast, formularios
│   └── images/
│       ├── logo/
│       │   └── kairos-logo.webp   # Logotipo principal
│       ├── hero/
│       │   └── hero-bg.webp       # Imagen fondo hero
│       ├── programas/
│       │   ├── defensa-personal.webp
│       │   ├── manejo-estres.webp
│       │   ├── acondicionamiento.webp
│       │   ├── autoconfianza.webp
│       │   └── corporativo.webp
│       └── nosotros/
│           └── nosotros-diferente.webp
└── pages/
    ├── nosotros.html              # Misión, visión y propuesta de valor
    ├── programas.html             # Catálogo de programas
    └── contacto.html             # Formulario de contacto y lista de espera
```

## Páginas

| Página | Ruta | Descripción |
|--------|------|-------------|
| Inicio | `index.html` | Hero, pilares, preview de programas, CTA lista de espera |
| Nosotros | `pages/nosotros.html` | Misión, visión, propuesta de valor, diferenciadores |
| Programas | `pages/programas.html` | 5 líneas de formación disponibles |
| Contacto | `pages/contacto.html` | Formulario de contacto y registro lista de espera |

## Cómo ejecutar

Abrir `index.html` directamente en el navegador o usar un servidor local:

```bash
# Con Python
python -m http.server 8000

# Con Node.js (npx)
npx serve .
```

Luego acceder a `http://localhost:8000`

## Autor

Proyecto KAIROS – Bucaramanga, Colombia
Desarrollado: 2025
