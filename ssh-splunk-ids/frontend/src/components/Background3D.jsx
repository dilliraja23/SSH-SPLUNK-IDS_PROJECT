import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { useTheme } from "../contexts/ThemeContext";

/**
 * CyberSecurityBackground (clean/minimal variant)
 * A quiet, professional full-screen 3D background: a sparse field of nodes
 * with faint connecting lines, drifting slowly. No rain, no icons, no clutter —
 * just enough motion to feel alive behind real UI.
 *
 * Usage:
 *   <CyberSecurityBackground />
 *   <div style={{ position: "relative", zIndex: 1 }}>...your app...</div>
 *
 * Props:
 *   particleCount   - number of nodes (default 90 - sparse, not busy)
 *   connectDistance - max distance to draw a line between two nodes (default 7)
 *   speed           - animation speed multiplier (default 0.5 - slow and calm)
 */
export default function CyberSecurityBackground({
  particleCount = 90,
  connectDistance = 7,
  speed = 0.5,
}) {
  const { isDark } = useTheme();
  const mountRef = useRef(null);

  const darkColors = {
    color: "#38bdf8",
    accentColor: "#1e40af",
    backgroundColor: "#050b17",
    fogColor: "#050b17"
  };

  const lightColors = {
    color: "#0ea5e9",
    accentColor: "#60a5fa",
    backgroundColor: "#ffffff",
    fogColor: "#f0f9ff"
  };

  const { color, accentColor, backgroundColor, fogColor } = isDark ? darkColors : lightColors;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(backgroundColor);
    scene.fog = new THREE.FogExp2(fogColor, 0.04);

    const camera = new THREE.PerspectiveCamera(
      55,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 20);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const nodePositions = [];
    const nodeVelocities = [];
    for (let i = 0; i < particleCount; i++) {
      nodePositions.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 36,
          (Math.random() - 0.5) * 22,
          (Math.random() - 0.5) * 20
        )
      );
      nodeVelocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.006
        )
      );
    }

    const nodeGeo = new THREE.BufferGeometry();
    const nodeArray = new Float32Array(particleCount * 3);
    nodePositions.forEach((p, i) => {
      nodeArray[i * 3] = p.x;
      nodeArray[i * 3 + 1] = p.y;
      nodeArray[i * 3 + 2] = p.z;
    });
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodeArray, 3));

    const nodeMat = new THREE.PointsMaterial({
      color,
      size: 0.16,
      transparent: true,
      opacity: isDark ? 0.7 : 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    scene.add(nodePoints);

    const maxConnections = 140;
    const pairs = [];
    outer: for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < connectDistance) {
          pairs.push([i, j]);
          if (pairs.length >= maxConnections) break outer;
        }
      }
    }

    const linePositions = new Float32Array(pairs.length * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: isDark ? 0.25 : 0.2,
    });
    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lineSegments);

    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const handleResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime() * speed;

      for (let i = 0; i < particleCount; i++) {
        const p = nodePositions[i];
        const v = nodeVelocities[i];
        p.add(v);
        if (Math.abs(p.x) > 18) v.x *= -1;
        if (Math.abs(p.y) > 11) v.y *= -1;
        if (Math.abs(p.z) > 10) v.z *= -1;
        nodeArray[i * 3] = p.x;
        nodeArray[i * 3 + 1] = p.y;
        nodeArray[i * 3 + 2] = p.z;
      }
      nodeGeo.attributes.position.needsUpdate = true;

      for (let k = 0; k < pairs.length; k++) {
        const [a, b] = pairs[k];
        const pa = nodePositions[a];
        const pb = nodePositions[b];
        const idx = k * 6;
        linePositions[idx] = pa.x;
        linePositions[idx + 1] = pa.y;
        linePositions[idx + 2] = pa.z;
        linePositions[idx + 3] = pb.x;
        linePositions[idx + 4] = pb.y;
        linePositions[idx + 5] = pb.z;
      }
      lineGeo.attributes.position.needsUpdate = true;

      nodePoints.rotation.y = t * 0.015;
      lineSegments.rotation.y = t * 0.015;

      camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.015;
      camera.position.y += (-mouse.y * 0.8 - camera.position.y) * 0.015;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [particleCount, connectDistance, color, accentColor, backgroundColor, fogColor, speed, isDark]);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}