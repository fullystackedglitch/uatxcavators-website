import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import "./CADViewer.css";

const CADViewer = ({ modelUrl, title = "TBM 3D Model" }) => {
  const mountRef = useRef(null);
  const [wireframe, setWireframe] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const sceneRef = useRef(null);
  const materialRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current || !modelUrl) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true });

    renderer.setSize(
      mountRef.current.clientWidth,
      mountRef.current.clientHeight
    );
    renderer.setClearColor(0xf5f0e1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // Load model (STL or GLTF)
    const isGLTF =
      modelUrl.toLowerCase().endsWith(".gltf") ||
      modelUrl.toLowerCase().endsWith(".glb");

    if (isGLTF) {
      // Load GLTF
      const loader = new GLTFLoader();
      loader.load(
        modelUrl,
        (gltf) => {
          const model = gltf.scene;

          // Compute bounding box for the entire model
          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());
          const size = box.getSize(new THREE.Vector3());

          // Center the model
          model.position.sub(center);

          // Scale to fit in view
          const maxDim = Math.max(size.x, size.y, size.z);
          const scale = 2 / maxDim;
          model.scale.set(scale, scale, scale);

          // Enable shadows for all meshes
          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
              // Store reference to first material for wireframe toggle
              if (!materialRef.current) {
                materialRef.current = child.material;
              }
            }
          });

          scene.add(model);
          camera.position.set(2, 2, 2);
          controls.update();
          setLoading(false);
        },
        (progress) => {
          console.log(
            "Loading progress:",
            (progress.loaded / progress.total) * 100 + "%"
          );
        },
        (error) => {
          console.error("Error loading GLTF:", error);
          setError("Failed to load 3D model");
          setLoading(false);
        }
      );
    } else {
      // Load STL
      const loader = new STLLoader();
      loader.load(
        modelUrl,
        (geometry) => {
          geometry.computeBoundingBox();
          const center = new THREE.Vector3();
          geometry.boundingBox.getCenter(center);
          geometry.translate(-center.x, -center.y, -center.z);

          const size = new THREE.Vector3();
          geometry.boundingBox.getSize(size);
          const maxDim = Math.max(size.x, size.y, size.z);
          const scale = 2 / maxDim;
          geometry.scale(scale, scale, scale);

          const material = new THREE.MeshStandardMaterial({
            color: 0x1a2238,
            metalness: 0.7,
            roughness: 0.2,
          });

          materialRef.current = material;
          const mesh = new THREE.Mesh(geometry, material);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          scene.add(mesh);

          // Add white edge lines for better visibility
          const edges = new THREE.EdgesGeometry(geometry);
          const lineMaterial = new THREE.LineBasicMaterial({
            color: 0xffffff,
            linewidth: 1,
          });
          const wireframe = new THREE.LineSegments(edges, lineMaterial);
          scene.add(wireframe);

          camera.position.set(2, 2, 2);
          controls.update();
          setLoading(false);
        },
        (progress) => {
          console.log(
            "Loading progress:",
            (progress.loaded / progress.total) * 100 + "%"
          );
        },
        (error) => {
          console.error("Error loading STL:", error);
          setError("Failed to load 3D model");
          setLoading(false);
        }
      );
    }

    sceneRef.current = { scene, camera, renderer, controls };

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle window resize
    const handleResize = () => {
      if (mountRef.current) {
        const width = mountRef.current.clientWidth;
        const height = mountRef.current.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);

      // Safely remove the renderer DOM element
      try {
        if (
          mountRef.current &&
          renderer.domElement &&
          mountRef.current.contains(renderer.domElement)
        ) {
          mountRef.current.removeChild(renderer.domElement);
        }
      } catch (error) {
        console.log("Renderer cleanup: DOM element already removed");
      }

      // Dispose of Three.js objects
      if (sceneRef.current) {
        const { scene, renderer: rendererRef } = sceneRef.current;

        // Clean up scene objects
        if (scene) {
          scene.traverse((object) => {
            if (object.geometry) {
              object.geometry.dispose();
            }
            if (object.material) {
              if (Array.isArray(object.material)) {
                object.material.forEach((material) => material.dispose());
              } else {
                object.material.dispose();
              }
            }
          });
          scene.clear();
        }

        // Dispose renderer
        if (rendererRef) {
          rendererRef.dispose();
        }
      }

      // Clear refs
      sceneRef.current = null;
      materialRef.current = null;
    };
  }, [modelUrl]);

  // Toggle wireframe
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.wireframe = wireframe;
    }
  }, [wireframe]);

  if (error) {
    return (
      <div className="cad-viewer-section">
        <div className="cad-container">
          <h2 className="cad-title">{title}</h2>
          <div className="error-message">
            <h3>Error Loading 3D Model</h3>
            <p>{error}</p>
            <p>Please check that the STL file exists at: {modelUrl}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cad-viewer-section">
      <div className="cad-container">
        <h2 className="cad-title">{title}</h2>

        <div className="viewer-instructions">
          <div className="instructions-grid">
            <div className="instruction-item">
              <span className="instruction-icon">🖱️</span>
              <span>Left click + drag to rotate</span>
            </div>
            <div className="instruction-item">
              <span className="instruction-icon">🔍</span>
              <span>Scroll to zoom in/out</span>
            </div>
            <div className="instruction-item">
              <span className="instruction-icon">✋</span>
              <span>Right click + drag to pan</span>
            </div>
            <div className="instruction-item">
              <span className="instruction-icon">📱</span>
              <span>Touch to interact on mobile</span>
            </div>
          </div>
        </div>

        <div className="canvas-container">
          {loading && (
            <div className="loader">
              <div className="loader-spinner"></div>
              <p>Loading 3D Model...</p>
            </div>
          )}
          <div ref={mountRef} style={{ width: "100%", height: "100%" }} />
        </div>
      </div>
    </div>
  );
};

export default CADViewer;
