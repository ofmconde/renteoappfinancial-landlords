# 📦 Pasos Exactos para Subir a GitHub y Deployar

## PASO 1: Crear Repositorio en GitHub

1. Ve a: **https://github.com**
2. Click en el botón **"+"** arriba a la derecha → **"New repository"**
3. Completa:
   - **Repository name**: `renteo-app`
   - **Description**: "Generador de estados de cuenta Renteo"
   - ✅ Marca **"Public"** (o Private si prefieres)
   - ❌ NO marques "Add a README file"
4. Click **"Create repository"**

---

## PASO 2: Subir Archivos a GitHub

### Opción A: Desde la Interfaz Web (Más Fácil)

1. En la página de tu nuevo repositorio, click **"uploading an existing file"**
2. Arrastra TODA la carpeta `renteo-app` que descargaste
3. Espera a que carguen todos los archivos
4. Click **"Commit changes"**

### Opción B: Desde Terminal (Si sabes usar Git)

```bash
# Navega a la carpeta del proyecto
cd renteo-app

# Inicializa Git
git init

# Agrega todos los archivos
git add .

# Crea el primer commit
git commit -m "Initial commit - Renteo statement generator"

# Conecta con GitHub (reemplaza TU-USUARIO)
git remote add origin https://github.com/TU-USUARIO/renteo-app.git

# Sube los archivos
git branch -M main
git push -u origin main
```

---

## PASO 3: Deployar en Vercel

1. Ve a: **https://vercel.com**
2. Click **"Sign Up"** → Elige **"Continue with GitHub"**
3. Autoriza el acceso de Vercel a GitHub
4. Una vez dentro, click **"Add New..."** → **"Project"**
5. Busca tu repositorio **"renteo-app"** en la lista
6. Click **"Import"**
7. **NO cambies nada** en la configuración (Vercel detecta automáticamente que es React/Vite)
8. Click **"Deploy"**
9. **¡Espera 1-2 minutos!** ☕

---

## PASO 4: Acceder a tu App

Cuando termine el deploy:
- Verás un mensaje **"Congratulations! 🎉"**
- Te dará una URL como: `https://renteo-app-abc123.vercel.app`
- Click en **"Visit"** para ver tu app funcionando

---

## 🔖 Guarda tu URL

**Importante**: Copia y guarda esta URL. Es la dirección permanente de tu app.

Puedes:
- Agregarla a favoritos
- Compartirla con quien necesite acceso
- Acceder desde cualquier dispositivo

---

## 🔄 Actualizaciones Futuras

Si quieres hacer cambios:
1. Edita los archivos en GitHub (o en tu computadora y súbelos)
2. Vercel detecta automáticamente los cambios
3. Re-deploya automáticamente
4. Tu URL se mantiene igual

---

## 🆘 Solución de Problemas

### "Build failed" en Vercel
- Verifica que todos los archivos estén en la carpeta correcta
- Asegúrate de que `package.json` esté en la raíz del proyecto

### No aparece la interfaz
- Espera unos segundos más, a veces tarda un poco
- Refresca la página (F5)

### ¿Necesitas cambiar algo?
- Edita el archivo directamente en GitHub
- Los cambios se aplicarán automáticamente

---

## 💡 Tip: Dominio Personalizado (Opcional)

Si quieres una URL más profesional:
1. En Vercel, ve a tu proyecto
2. Settings → Domains
3. Agrega un dominio personalizado (ej: `renteo.tuempresa.com`)
4. Vercel te dará instrucciones para configurar el DNS

---

## ✅ Checklist Final

- [ ] Repositorio creado en GitHub
- [ ] Archivos subidos correctamente
- [ ] Cuenta creada en Vercel
- [ ] Proyecto importado desde GitHub
- [ ] Deploy exitoso
- [ ] URL guardada y funcional
- [ ] App probada desde diferentes dispositivos

---

**¡Listo! Tu app está en línea 24/7, gratis y accesible desde cualquier lugar.**
