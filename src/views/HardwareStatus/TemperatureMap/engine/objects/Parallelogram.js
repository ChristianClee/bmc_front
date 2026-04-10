/*eslint-disable*/
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

class BaseFigure {
  constructor() {
  }

  setOptionsForPhongMaterial(elem, materiaOption, name) {
    elem.name = name;
    elem.userData.defaultColor = new THREE.Color(materiaOption.color);
  }

  getPhongMaterialMaterial(materiaOption) {
    return new THREE.MeshPhongMaterial(materiaOption);
  }

  getLineSegmentsMesh(geometry, materiaOption) {
    const geometryEdges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial(materiaOption);

    return new THREE.LineSegments(
      geometryEdges,
      lineMaterial,
    );
  }
}

class Parallelepiped extends BaseFigure {
  constructor(param, name) {
    super();
    this.param = param;
    this.name = name;
    this.baseElem = null;
  }

  getPhongMaterialMesh(materiaOption) {
    const geometryBox = this.getGeometry();
    const phongMatirial = this.getPhongMaterialMaterial(materiaOption);

    const elem = new THREE.Mesh(geometryBox, phongMatirial);
    this.setOptionsForPhongMaterial(elem, materiaOption, this.name);
    return elem;
  }

  getLineSegmentsMesh(materiaOption) {
    const geometry = this.getGeometry();
    return super.getLineSegmentsMesh(geometry, materiaOption);
  }

  getGeometry() {
    return new THREE.BoxGeometry(...this.param);
  }
}

class MotherBoard extends BaseFigure {
  constructor(name) {
    super();
    this.name = name;
  }

  getPhongMaterialMesh(materiaOption) {
    const geometryBox = this.getGeometry();
    const phongMatirial = this.getPhongMaterialMaterial(materiaOption);
    const motherBoardMesh = new THREE.Mesh(geometryBox, phongMatirial);
    this.setOptionsForPhongMaterial(motherBoardMesh, materiaOption, this.name);
    return motherBoardMesh;
  }

  getLineSegmentsMesh(materiaOption) {
    const geometry = this.getGeometry();
    return super.getLineSegmentsMesh(geometry, materiaOption);
  }

  getGeometry() {
    const x_box_1 = 21.5;
    const y = 0.3;
    const z_box_1 = 30.5;

    const x_box_2 = 11.5;
    const z_box_2 = 21.5;

    const geometry = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      0, 0, 0,           // 0
      21.5, 0,  0,       // 1
      21.5, 0,  -9,      // 2
      33, 0, -9,          // 3
      33, 0, -30.5,      // 4
      0, 0, -30.5,       // 5

      0, -0.3, 0,           // 6
      21.5, -0.3,  0,       // 7
      21.5, -0.3,  -9,      // 8
      33, -0.3, -9,          // 9
      33, -0.3, -30.5,      // 10
      0, -0.3, -30.5,       // 11

      0, -0.3, 0,    //12
      21.5, -0.3, 0, //13
      21.5, 0, 0,    //14
      0, 0, 0,       //15

      21.5, -0.3, 0, // 16
      21.5, -0.3, -9, // 17
      21.5, 0, -9, // 18
      21.5, 0, 0, // 19

      21.5, -0.3, -9, // 20
      33, -0.3, -9, //21
      33, 0, -9, //22
      21.5, 0, -9, // 23

      33, -0.3, -9, // 24
      33, -0.3, -30.5, // 25
      33, 0, -30.5, // 26
      33, 0, -9, // 27

      33, -0.3, -30.5, // 28
      0, -0.3, -30.5, // 29
      0, 0, -30.5, // 30
      33, 0, -30.5, // 31

      0, -0.3, -30.5, // 32
      0, -0.3, 0, //33
      0, 0, 0, //34
      0, 0, -30.5, //35
    ]);

    const indices = new Uint16Array([
      0, 1, 2,
      2, 3, 4,
      4, 5, 2,
      5, 0, 2,

      8, 7, 6,
      6, 11, 8,
      8, 11, 10,
      10, 9, 8,

      12, 13, 14,
      14, 15, 12,

      16, 17, 18,
      18, 19, 16,

      20, 21, 22,
      22, 23, 20,

      24, 25, 26,
      26, 27, 24,

      28, 29, 30,
      30, 31, 28,

      32, 33, 34,
      34, 35, 32,
    ]);
    
    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geometry.setIndex(new THREE.BufferAttribute(indices, 1));
    geometry.computeVertexNormals();

    geometry.translate(-33 / 2, 0.3 / 2, 30.5 / 2);

    return geometry;
  }
}

class Radiator extends BaseFigure {
  constructor(param, name, frequencyPlanks = 8, heightPlatform = 1) {
    super();
    this.name = name;
    this.param = param;
    this.frequencyPlanks = frequencyPlanks;
    this.heightPlatform = heightPlatform;
  }

  getPhongMaterialMesh(materiaOption) {
    const geometryBox = this.getGeometry();
    const phongMatirial = this.getPhongMaterialMaterial(materiaOption);

    const motherBoardMesh = new THREE.Mesh(geometryBox, phongMatirial);
    this.setOptionsForPhongMaterial(motherBoardMesh, materiaOption, this.name);
    return motherBoardMesh;
  }

  getGeometry() {
    const x_len = this.param[0];
    const y_len = this.param[1];
    const z_len = this.param[2];
    const y_height = y_len - this.heightPlatform;

    const planks_geometry = [];
    const plank_width = 0.05;
    
    for (let z = 0; z <= z_len + (plank_width * 2); z += plank_width * this.frequencyPlanks) {
      const plank_geometry = new THREE.BoxGeometry(x_len, y_height, plank_width);
      plank_geometry.translate(0, y_height / 2 + this.heightPlatform / 2, z - z_len / 2);
      planks_geometry.push(plank_geometry);
    }

    const footerPlank = new THREE.BoxGeometry(x_len, this.heightPlatform, z_len + plank_width);
    let mergedGeomety = mergeGeometries([...planks_geometry, footerPlank]);
    mergedGeomety = mergeVertices(mergedGeomety);
    mergedGeomety.translate(0, this.heightPlatform / 2 - y_len / 2, 0);
    return mergedGeomety;
  }
}

class Vrm extends BaseFigure {
  constructor(radiatorSize, boxSise, name) {
    super();
    this.name = name;
    this.radiatorSize = radiatorSize;
    this.boxSize = boxSise;
    this.heightPlatform = 0.3;
    this.frequencyPlanks = 8;
  }

  getPhongMaterialMesh(materiaOption) {
    const geometryBox = this.getGeometry(materiaOption);
    const phongMatirial = this.getPhongMaterialMaterial(materiaOption);
    const vrmMash = new THREE.Mesh(geometryBox, phongMatirial);
    this.setOptionsForPhongMaterial(vrmMash, materiaOption, this.name);
    return vrmMash;
  }

  getGeometry(materiaOption) {
    const radiator = new Radiator(this.radiatorSize, this.name, this.frequencyPlanks, this.heightPlatform).getPhongMaterialMesh(materiaOption);
    const geometryRadiator = radiator.geometry.clone();
    const gap_box = 0.3;

    const test = [];
    for (let i = 0; i < 7; i++) {
      const box = new THREE.BoxGeometry(...this.boxSize);
      box.translate(
        (this.radiatorSize[0] + this.boxSize[0]) / 2 + 0.2,
        (-this.radiatorSize[1] + this.boxSize[1]) / 2,
        ((this.boxSize[2] + gap_box) * i) - this.radiatorSize[2] / 2 + 0.8
      );
      test.push(box);
    }
    
    let mergedGeomety = mergeGeometries([geometryRadiator, ...test]);
    mergedGeomety = mergeVertices(mergedGeomety);
    return mergedGeomety;
  }
}

export { Parallelepiped, MotherBoard, Radiator, Vrm };