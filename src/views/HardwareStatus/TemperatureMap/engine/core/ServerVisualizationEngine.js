/*eslint-disable*/
import * as THREE from 'three';
import { SceneManager } from "./SceneManager";
import { MyCanvas } from '../utilites/canvas';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MyMesh } from '../objects/Parallelogram';
import { DisplayManager } from './DisplayInfo';

class ServerVisualizationEngine {
  static container = null;
  static containerWidth = 0;
  static sceneManager;
  static camera;
  static renderer;
  static controls;
  static raycaster;
  static mouse = null;
  static activeMesh = null;
  static hoverColor = 0xffffff;
  static displayManager;
  static stopRender;
  static itemThermalData;

  static init() {
    if (!this.container) return;
    this.setupInfoDisplay();

    this.sceneManager = new SceneManager(this.displayManager.isTransparent, this.itemThermalData, this.stopRender);
    this.containerWidth = this.container.clientWidth;

    this.setupCamera();
    this.setupRenderer();
    this.setupLighting();
    this.setupOrbitControls();
    this.setupRaycaster();
    this.setupEventListeners();
  }

  static setupCamera() {
    if (!this.container) return;
    this.camera = new THREE.PerspectiveCamera(
      75, this.container.width / this.container.height, 0.1, 100
    );
    this.camera.position.set(20, 10, 20);
  }

  static setupRenderer() {
    if (!this.container) return;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, canvas: this.container });
  }

  static setupLighting() {
    const directionalLight_1 = new THREE.DirectionalLight(0xffffff, 3);
    const directionalLight_2 = new THREE.DirectionalLight(0xffffff, 1);

    directionalLight_1.position.set(45, 55, 60);
    directionalLight_2.position.set(-40, -45, -55);

    this.sceneManager.scene.add(directionalLight_1, directionalLight_2);
  }

  static setupOrbitControls() {
    if (!this.container) return;
    this.controls = new OrbitControls(this.camera, this.container);
  }

  static setupRaycaster() {
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
  }

  static setupEventListeners() {
    if (!this.container) return;
    this.container.addEventListener('mousemove', this.mouseMove);
  }

  static mouseMove = (event) => {
    if (!this.container || !this.mouse) return;
    const rect = this.container.getBoundingClientRect();
    
    let x = Math.round(event.clientX - rect.left);
    let y = Math.round(event.clientY - rect.top);

    this.mouse.x = (x / rect.width) * 2 - 1;
    this.mouse.y = -(y / rect.height) * 2 + 1;
  }

  static normalazeSize() {
    if (!this.container) return;
    if (this.container.clientWidth === this.containerWidth) return;

    MyCanvas.setSizeCanvas(this.container);
    this.containerWidth = this.container.clientWidth;
    this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight, false);
  }

  static handleHover() {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersets = this.raycaster.intersectObjects(Array.from(this.sceneManager.components.values()));

    if (intersets.length > 0) {
      const intersectedMesh = intersets[0].object;
      if (this.activeMesh !== intersectedMesh) {
        this.resetAllComponentColor();
        this.highlightComponent(intersectedMesh);
        this.displayManager.setText(intersectedMesh.name);
        this.activeMesh = intersectedMesh;
      }
    } else {
      if (this.activeMesh !== null) {
        this.resetAllComponentColor();
        this.displayManager.setText('');
        this.activeMesh = null;
      }
    }
  }

  static highlightComponent(component) {
    component.material.color.set(this.hoverColor);
  }

  static setupInfoDisplay() {
    if (!this.container) return;

    const parentContainer = this.container.parentElement;
    
    this.displayManager = DisplayManager;
    parentContainer.append(this.displayManager.managerPanel);
  }

  static roteteCamera360() {
    this.sceneManager.scene.rotation.y += 0.0005;
  }

  static resetAllComponentColor() {
    Array.from(this.sceneManager.components.values())
      .forEach((component) => {
        component.material.color.copy(component.userData.defaultColor);
      });
  }

  static startAnimate() {
    requestAnimationFrame((time) => this.animate(time));
  }

  static stopAnimate() {}

  static animate(time) {
    // console.log('ss');
    
    if (this.stopRender?.stopRender) return;

    if (this.displayManager.isRotateScene.value) {
      this.roteteCamera360();
    }
    if (this.mouse) {
      this.handleHover();
    }
    this.normalazeSize();
    this.controls.update();
    this.renderer.render(this.sceneManager.scene, this.camera);
    
    requestAnimationFrame((time) => this.animate(time));
  }

  static resize() {}
}

export { ServerVisualizationEngine };