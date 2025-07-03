# 3D CAD Viewer Setup Instructions

## Step 1: Install Required Dependencies

Run this command in your project directory:

```bash
npm install three @react-three/fiber @react-three/drei
```

## Step 2: Export STL from Onshape

1. **Open your Onshape document**
2. **Right-click on the part/assembly** you want to export
3. **Select "Export"** 
4. **Choose "STL" format**
5. **Set the units** (recommend mm or inches)
6. **Set resolution** (recommend "Fine" for quality)
7. **Download the file**

## Step 3: Add STL File to Project

1. **Place your STL file** in the `public/models/` directory
2. **Rename it** to `tbm-assembly.stl` (or update the modelUrl in TBM.js)
3. **The file should be at:** `public/models/tbm-assembly.stl`

## Step 4: Enable the Viewer

In `src/components/TBM.js`, change:

```javascript
<CADViewer 
  modelUrl={null} 
  title="Interactive TBM Design"
/>
```

To:

```javascript
<CADViewer 
  modelUrl="/models/tbm-assembly.stl" 
  title="Interactive TBM Design"
/>
```

## Features You'll Get:

- **Full 3D Interaction**: Rotate, zoom, pan just like CAD software
- **Wireframe/Solid Toggle**: Switch between viewing modes  
- **Auto-rotation Option**: Showcase the model automatically
- **Mobile Support**: Touch controls for smartphones/tablets
- **Professional Lighting**: Studio-quality rendering
- **Loading States**: Smooth experience while model loads

## Alternative: Onshape Embedded Viewer

If you prefer to embed Onshape's native viewer instead:

1. **Get your Onshape share URL**
2. **Replace the CADViewer component** with:

```javascript
<div className="onshape-viewer">
  <h2>Interactive TBM Design</h2>
  <iframe
    src="https://cad.onshape.com/documents/YOUR_DOCUMENT_ID/w/YOUR_WORKSPACE_ID/e/YOUR_ELEMENT_ID"
    width="100%"
    height="600px"
    frameBorder="0"
    title="TBM 3D Model"
  />
</div>
```

## Troubleshooting

**Model not loading?**
- Check file path: `public/models/tbm-assembly.stl`
- Verify STL file is valid (open in 3D viewer software)
- Check browser console for errors

**Model too big/small?**
- Adjust the scale value in `CADViewer.js` STLModel component
- Re-export from Onshape with different units

**Performance issues?**
- Reduce STL resolution in Onshape export
- Consider using decimation tools to reduce triangle count

## File Structure

```
your-project/
├── public/
│   └── models/
│       └── tbm-assembly.stl          # Your Onshape export
├── src/
│   └── components/
│       ├── CADViewer.js              # 3D viewer component
│       ├── CADViewer.css             # Viewer styles
│       └── TBM.js                    # Updated with viewer
``` 