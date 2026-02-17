# 🧾 Generador de Estados de Cuenta Renteo

Aplicación web para generar estados de cuenta automáticos con el formato Renteo.

## 🚀 Inicio Rápido

### Opción 1: Deploy en Vercel (Recomendado - 2 minutos)

1. **Fork este repositorio** en GitHub
2. **Ve a [Vercel](https://vercel.com)** y regístrate con tu cuenta de GitHub
3. **Crea un nuevo proyecto** e importa tu repositorio
4. **Click en Deploy** - ¡Listo!

Tu app estará disponible en una URL como: `https://tu-app.vercel.app`

### Opción 2: Ejecutar Localmente

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Abrir en navegador
# http://localhost:5173
```

## 📋 Características

✅ Agregar/editar/eliminar reservas  
✅ Cálculo automático de noches  
✅ Tarifas de servicio configurables  
✅ Métricas de desempeño (ADR, Occupancy, NOI)  
✅ Generación de PDF con formato Renteo  
✅ Interfaz responsive  

## 🛠️ Tecnologías

- React 18
- Vite
- Tailwind CSS
- Lucide React (iconos)

## 📖 Uso

1. **Configurar datos generales**: ID del inmueble, período, días del mes
2. **Agregar reservas**: Click en "Agregar Reserva" y completa los datos
3. **Ver resumen**: Los cálculos se actualizan automáticamente
4. **Generar PDF**: Click en el botón para descargar el estado de cuenta

## 🔧 Configuración de Tarifas

Por defecto:
- Renteo: 19% (IVA incluido)
- Airbnb: 3%
- Procesamiento USD: 2.56%

Puedes ajustar estos valores en la sección de configuración.

## 📝 Licencia

MIT - Uso libre para proyectos personales y comerciales
