/*eslint-disable*/
import * as THREE from 'three';
import { Parallelepiped, MotherBoard, Radiator, MyMesh, Vrm } from '../objects/Parallelogram';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';

const pch = {
  radiator: {
    size: {
      x_len: 6.5,
      y_len: 1.5,
      z_len: 6,
    },
    heightPlatform: 0.6,
  },
  pch: {
    size: {
      x_len: 3,
      y_len: 0.4,
      z_len: 2,
    }
  },
};

const motherBoard = Object.freeze({
  size: {
    x_len: 33,
    y_len: 0.3,
    z_len: 30.5,
  }
});

const dimmElem = {
  slot: {
    size: {
      x_len: 14,
      y_len: 0.5,
      z_len: 0.6,
    }
  },
  dimm: {
    size: {
      x_len: 13,
      y_len: 2.7,
      z_len: 0.2,
    }
  }
};

const cpu = {
  radiator: {
    size: {
      x_len: 11,
      y_len: 3.5,
      z_len: 8,
    },
    heightPlatform: 1.2
  },
  cpu: {
    size: {
      x_len: 8,
      y_len: 0.4,
      z_len: 6,
    }
  },
};

const vrm = {
  radiator: {
    size: {
      x_len: 1,
      y_len: 1.5,
      z_len: 7,
    }
  },
  box: {
    size: {
      x_len: 1,
      y_len: 0.9,
      z_len: 0.6,
    }
  }
};

class SceneManager {
  constructor(isTransparent, itemTherm, stopRender) {
    this.scene = new THREE.Scene();
    this.components = new Map();
    this.opacityMatirialOptions = {
      opacity: 0.4,
      transparent: true
    };
    this.saticColor = 0x90a0a0;
    this.isTransparent = isTransparent;
    this.notThermalElements = [];
    this.stopRender = stopRender;
    this.itemTherm = itemTherm;
    this.addThermalMashes();
    this.addNotThermalMashes();
    this.checkManageSetting();
  }

  addThermalMashes() {
    this.addCPUs();
    this.addVRM();
    this.addPch();
    this.addDimms();
  }

  addNotThermalMashes() {
    this.addMotherBoard(this.isTransparent.value);
    this.addDimmSlots(this.isTransparent.value);
    this.addPciExpress(this.isTransparent.value);
  }

  checkManageSetting() {
    const isTransparentClon = JSON.parse(JSON.stringify(this.isTransparent));
    let itemsTherm = JSON.parse(JSON.stringify(this.itemTherm.items));

    const innerCheck = () => {
      setTimeout(() => {
        if (this.stopRender?.stopRender) return;
        if (isTransparentClon.value !== this.isTransparent.value) {
          this.removeNotThermalElements();
          this.addNotThermalMashes();
          isTransparentClon.value = this.isTransparent.value;
        }
        if (JSON.stringify(itemsTherm) !== JSON.stringify(this.itemTherm.items)) {
          this.removeThermalElements();
          this.addThermalMashes();
          itemsTherm = JSON.parse(JSON.stringify(this.itemTherm.items));
        }
        innerCheck();
      }, 100);
    };
    return innerCheck();
  }

  removeNotThermalElements() {
    this.notThermalElements.forEach(i => this.scene.remove(i));
    this.notThermalElements = [];
  }

  removeThermalElements() {
    Array.from(this.components.values()).forEach(i => this.scene.remove(i));
    this.components.clear();
  }

  addMotherBoard(isTransparent) {
    let motherBoard_3d;
    if (isTransparent) {
      motherBoard_3d = new MotherBoard('motherBoard').getLineSegmentsMesh({ color: 0xeeeeee });
    } else {
      motherBoard_3d = new MotherBoard('motherBoard').getPhongMaterialMesh({ color: 0xeeeeee });
    }
    this.notThermalElements.push(motherBoard_3d);
    this.scene.add(motherBoard_3d);
  }

  addCPUs() {
    const cpus = this.itemTherm.items.cpu;
    const cpuSizes = Object.values(cpu.radiator.size);
    
    if (cpus[0]) {
      const currentThermal = cpus[0].tempThermal;
      const minTermal = this.itemTherm.temperatureLimits.min;
      const maxTermal = this.itemTherm.temperatureLimits.max;
      const color = { color: this.getColor(currentThermal, minTermal, maxTermal) };
      const nameRadiator = `${cpus[0].name} ${currentThermal ? currentThermal + '°C' : ''}`;

      const matirialOption = Object.assign(
        this.opacityMatirialOptions,
        color,
      );

      const radiator_1 = new Radiator(cpuSizes, nameRadiator, 4, cpu.radiator.heightPlatform).getPhongMaterialMesh(matirialOption);
      const cpu_1 = new Parallelepiped([8, 0.4, 6], 'cpu_0').getPhongMaterialMesh(color);
      translateCPU(radiator_1, cpu_1, 7.4);
      this.scene.add(cpu_1);
      this.scene.add(radiator_1);
      this.components.set(cpus[0].name, radiator_1);
    }
    
    if (cpus[1]) {
      const currentThermal = cpus[0].tempThermal;
      const minTermal = this.itemTherm.temperatureLimits.min;
      const maxTermal = this.itemTherm.temperatureLimits.max;
      const color = { color: this.getColor(currentThermal, minTermal, maxTermal) };
      const nameRadiator = `${cpus[0].name} ${currentThermal ? currentThermal + '°C' : ''}`;

      const matirialOption = Object.assign(
        this.opacityMatirialOptions,
        color,
      );

      const radiator_2 = new Radiator(cpuSizes, nameRadiator, 4, cpu.radiator.heightPlatform).getPhongMaterialMesh(matirialOption);
      const cpu_2 = new Parallelepiped([8, 0.4, 6], 'cpu_0').getPhongMaterialMesh({ color: 0xfa0000 });
      translateCPU(radiator_2, cpu_2, -7.4);
      this.scene.add(cpu_2);
      this.scene.add(radiator_2);
      this.components.set(cpus[1].name, radiator_2);
    }

    function translateCPU(radiatorElem, pcuElem, z_move) {
      radiatorElem.translateX((-motherBoard.size.x_len + cpu.radiator.size.x_len) / 2 + 4);
      radiatorElem.translateY((cpu.radiator.size.y_len - motherBoard.size.y_len) / 2 - 0.2);
      radiatorElem.translateZ(z_move);

      pcuElem.translateX((-motherBoard.size.x_len + cpu.cpu.size.x_len) / 2 + 4 + (cpu.radiator.size.x_len - cpu.cpu.size.x_len) / 2);
      pcuElem.translateY((motherBoard.size.y_len + cpu.cpu.size.y_len) / 2);
      pcuElem.translateZ(z_move);
    }
  }

  addDimms() {
    const dimms = getTestDimm.call(this);

    for (let i = 0; i < dimms.length; i++) {
      if (!dimms[i]) continue;
      const currentThermal = dimms[i].tempThermal;
      const minTermal = this.itemTherm.temperatureLimits.min;
      const maxTermal = this.itemTherm.temperatureLimits.max;
      const matirialOption = { color: this.getColor(currentThermal, minTermal, maxTermal) };
      const nameRadiator = `${dimms[i].name} ${currentThermal ? currentThermal + '°C' : ''}`;

      const dimmSizes = Object.values(dimmElem.dimm.size);
      const dimm_3d = new Parallelepiped(dimmSizes, nameRadiator).getPhongMaterialMesh(matirialOption);

      dimm_3d.translateY(motherBoard.size.y_len / 2 + dimmElem.slot.size.y_len + dimmElem.dimm.size.y_len / 2);
      translateByZ_one(dimm_3d, i);
      this.scene.add(dimm_3d);
      this.components.set(dimms[i].name, dimm_3d);
    }

    function getTestDimm() {
      const dimms = this.itemTherm.items.dimm;
      const testDimm = Array(16).fill(null);

      dimms.forEach(i => {
        const isA = i.name.split(' ')[1].includes('A');
        const isB = i.name.split(' ')[1].includes('B');
        const isC = i.name.split(' ')[1].includes('C');
        const isD = i.name.split(' ')[1].includes('D');
        const isE = i.name.split(' ')[1].includes('E');
        const isF = i.name.split(' ')[1].includes('F');
        const isG = i.name.split(' ')[1].includes('G');
        const isH = i.name.split(' ')[1].includes('H');
        const isCPU1 = i.name.split(' ')[2].includes('1');
        const isCPU2 = i.name.split(' ')[2].includes('2');

        if (isA && isCPU1) testDimm[0] = i;
        else if (isB && isCPU1) testDimm[1] = i;
        else if (isC && isCPU1) testDimm[3] = i;
        else if (isD && isCPU1) testDimm[2] = i;
        else if (isE && isCPU1) testDimm[6] = i;
        else if (isF && isCPU1) testDimm[5] = i;
        else if (isG && isCPU1) testDimm[4] = i;
        else if (isH && isCPU1) testDimm[7] = i;
        else if (isA && isCPU2) testDimm[8] = i;
        else if (isB && isCPU2) testDimm[9] = i;
        else if (isC && isCPU2) testDimm[10] = i;
        else if (isD && isCPU2) testDimm[11] = i;
        else if (isE && isCPU2) testDimm[12] = i;
        else if (isF && isCPU2) testDimm[13] = i;
        else if (isG && isCPU2) testDimm[14] = i;
        else if (isH && isCPU2) testDimm[15] = i;
      });

      return testDimm;
    }

    function translateByZ_one(dimm_3d, i) {
      const slotGapFirst = 0.5;
      const slotGapSecond = 8.7;
      const slotGapThird = 8.7;

      if (i < 4) {
        translateByZ_two(dimm_3d, i, [slotGapFirst]);
      } else if (i < 12) {
        translateByZ_two(dimm_3d, i, [slotGapFirst, slotGapSecond]);
      } else {
        translateByZ_two(dimm_3d, i, [slotGapFirst, slotGapSecond, slotGapThird]);
      }
    }

    function translateByZ_two(dimm_3d, i, gaps) {
      const slotGap_Z = dimmElem.slot.size.z_len * i + (i * 0.165);
      const slotGap_Z2 = gaps.reduce((acc, num) => acc + num, 0);
      const diff_x_slotDimm = (dimmElem.slot.size.x_len - dimmElem.dimm.size.x_len) / 2;
      const senterDim = (dimmElem.slot.size.z_len - dimmElem.dimm.size.z_len) / 2;
      dimm_3d.translateX((-motherBoard.size.x_len + dimmElem.dimm.size.x_len) / 2 + 1.5 + diff_x_slotDimm);
      dimm_3d.translateZ((motherBoard.size.z_len - dimmElem.dimm.size.z_len) / 2 - slotGap_Z2 - (slotGap_Z + senterDim));
    }
  }

  addDimmSlots(isTransparent) {
    const countDims = 16;
    for (let i = 0; i < countDims; i++) {
      const slotSizes = Object.values(dimmElem.slot.size);
      let slot_3d;
      
      if (isTransparent) {
        slot_3d = new Parallelepiped(slotSizes, `dimmSlot_${i}`).getLineSegmentsMesh({ color: 0xeeeeee });
      } else {
        const matirialOption = { color: this.saticColor };
        slot_3d = new Parallelepiped(slotSizes, `dimmSlot_${i}`).getPhongMaterialMesh(matirialOption);
      }

      slot_3d.translateY(dimmElem.slot.size.y_len / 2 + motherBoard.size.y_len / 2);
      translateByZ_one(slot_3d, i);
      this.scene.add(slot_3d);
      this.notThermalElements.push(slot_3d);
    }

    function translateByZ_one(slot_3d, i) {
      const slotGapFirst = 0.5;
      const slotGapSecond = 8.7;
      const slotGapThird = 8.7;

      if (i < 4) {
        translateByZ_two(slot_3d, i, [slotGapFirst]);
      } else if (i < 12) {
        translateByZ_two(slot_3d, i, [slotGapFirst, slotGapSecond]);
      } else {
        translateByZ_two(slot_3d, i, [slotGapFirst, slotGapSecond, slotGapThird]);
      }
    }

    function translateByZ_two(slot_3d, i, gaps) {
      const slotGap_Z = dimmElem.slot.size.z_len * i + (i * 0.165);
      const slotGap_Z2 = gaps.reduce((acc, num) => acc + num, 0);
      slot_3d.translateX((-motherBoard.size.x_len + dimmElem.slot.size.x_len) / 2 + 1.5);
      slot_3d.translateZ((motherBoard.size.z_len - dimmElem.slot.size.z_len) / 2 - slotGap_Z2 - slotGap_Z);
    }
  }

  addPch() {
    const mypch = this.itemTherm.items.pch;
    const radiatorSize = Object.values(pch.radiator.size);
    const pchSize = Object.values(pch.pch.size);

    const currentThermal = mypch.tempThermal;
    const minTermal = this.itemTherm.temperatureLimits.min;
    const maxTermal = this.itemTherm.temperatureLimits.max;
    const color = { color: this.getColor(currentThermal, minTermal, maxTermal) };
    const matirialOption = Object.assign(this.opacityMatirialOptions, color);
    const nameRadiator = `${mypch.name} ${currentThermal ? currentThermal + '°C' : ''}`;

    const radiator = new Radiator(radiatorSize, nameRadiator, 8, pch.radiator.heightPlatform).getPhongMaterialMesh(matirialOption);
    const pch_1 = new Parallelepiped(pchSize, 'pch_0').getPhongMaterialMesh(color);
    translatePCH(radiator, pch_1);
    this.scene.add(radiator);
    this.scene.add(pch_1);
    this.components.set(mypch.name, radiator);

    function translatePCH(radiatorElem, pchElem) {
      radiatorElem.translateX(motherBoard.size.x_len / 2 - pch.radiator.size.x_len / 2 - 4.2);
      radiatorElem.translateY(pch.radiator.size.y_len / 2 + motherBoard.size.y_len / 2);
      radiatorElem.translateZ((-motherBoard.size.z_len + pch.radiator.size.z_len) / 2 + 15);

      pchElem.translateX(motherBoard.size.x_len / 2 - pch.radiator.size.x_len / 2 - 4.2);
      pchElem.translateY(pch.pch.size.y_len / 2 + motherBoard.size.y_len / 2);
      pchElem.translateZ((-motherBoard.size.z_len + pch.radiator.size.z_len) / 2 + 15);
    }
  }

  addVRM() {
    const vrms = this.itemTherm.items.vrm;
    const radiatorSizes = Object.values(vrm.radiator.size);
    const boxSizes = Object.values(vrm.box.size);

    if (vrms[0]) {
      const currentThermal = vrms[0].tempThermal;
      const minTermal = this.itemTherm.temperatureLimits.min;
      const maxTermal = this.itemTherm.temperatureLimits.max;
      const color = { color: this.getColor(currentThermal, minTermal, maxTermal) };
      const nameRadiator = `${vrms[0].name} ${currentThermal ? currentThermal + '°C' : ''}`;

      const vrm_1 = new Vrm(radiatorSizes, boxSizes, nameRadiator).getPhongMaterialMesh(color);
      translateVRM(vrm_1, 7.6);
      this.scene.add(vrm_1);
      this.components.set(vrms[0].name, vrm_1);
    }

    if (vrms[1]) {
      const currentThermal = vrms[1].tempThermal;
      const minTermal = this.itemTherm.temperatureLimits.min;
      const maxTermal = this.itemTherm.temperatureLimits.max;
      const color = { color: this.getColor(currentThermal, minTermal, maxTermal) };
      const nameRadiator = `${vrms[1].name} ${currentThermal ? currentThermal + '°C' : ''}`;

      const vrm_2 = new Vrm(radiatorSizes, boxSizes, nameRadiator).getPhongMaterialMesh(color);
      translateVRM(vrm_2, -7.6);
      this.scene.add(vrm_2);
      this.components.set(vrms[1].name, vrm_2);
    }

    function translateVRM(vrmElem, z_move) {
      vrmElem.translateX((-motherBoard.size.x_len + vrm.radiator.size.x_len) / 2 + 1.5);
      vrmElem.translateY((vrm.radiator.size.y_len + motherBoard.size.y_len) / 2);
      vrmElem.translateZ(z_move);
    }
  }

  addPciExpress(isTransparent) {
    const countDims = 5;
    const bigPCIeSlotSize = [9, 1, 0.5];
    const smallPCIeSlotSize = [5.5, 1, 0.5];
    const gap = 2;
    const bigPCIeElemSize = [14.5, 9.5, 0.2];
    const smallPCIeElemSize = [14, 5.5, 0.2];
    const matirialOption = Object.assign({ color: this.saticColor });
    const lineSegmentColor = { color: 0xffffff };

    for (let i = 0; i < countDims; i++) {
      let slot_3d;
      let pci_elem;
      
      if (i < 2) {
        if (isTransparent) {
          slot_3d = new Parallelepiped(bigPCIeSlotSize, `pciSlot_${i}`).getLineSegmentsMesh(lineSegmentColor);
          pci_elem = new Parallelepiped(bigPCIeElemSize, `pciElem_${i}`).getLineSegmentsMesh(lineSegmentColor);
        } else {
          slot_3d = new Parallelepiped(bigPCIeSlotSize, `pciSlot_${i}`).getPhongMaterialMesh(matirialOption);
          pci_elem = new Parallelepiped(bigPCIeElemSize, `pciElem_${i}`).getPhongMaterialMesh(matirialOption);
        }
        translatePciBigItems(slot_3d, pci_elem, i);
      } else if (i === 2) {
        if (isTransparent) {
          slot_3d = new Parallelepiped(smallPCIeSlotSize, `pciSlot_${i}`).getLineSegmentsMesh(lineSegmentColor);
          pci_elem = new Parallelepiped(smallPCIeElemSize, `pciElem_${i}`).getLineSegmentsMesh(lineSegmentColor);
        } else {
          slot_3d = new Parallelepiped(smallPCIeSlotSize, `pciSlot_${i}`).getPhongMaterialMesh(matirialOption);
          pci_elem = new Parallelepiped(smallPCIeElemSize, `pciElem_${i}`).getPhongMaterialMesh(matirialOption);
        }
        translateSmallPciItems(slot_3d, pci_elem, i);
      } else if (i === 3) {
        if (isTransparent) {
          slot_3d = new Parallelepiped(bigPCIeSlotSize, `pciSlot_${i}`).getLineSegmentsMesh(lineSegmentColor);
          pci_elem = new Parallelepiped(bigPCIeElemSize, `pciElem_${i}`).getLineSegmentsMesh(lineSegmentColor);
        } else {
          slot_3d = new Parallelepiped(bigPCIeSlotSize, `pciSlot_${i}`).getPhongMaterialMesh(matirialOption);
          pci_elem = new Parallelepiped(bigPCIeElemSize, `pciElem_${i}`).getPhongMaterialMesh(matirialOption);
        }
        translatePciBigItems(slot_3d, pci_elem, i);
      } else {
        if (isTransparent) {
          slot_3d = new Parallelepiped(smallPCIeSlotSize, `pciSlot_${i}`).getLineSegmentsMesh(lineSegmentColor);
          pci_elem = new Parallelepiped(smallPCIeElemSize, `pciElem_${i}`).getLineSegmentsMesh(lineSegmentColor);
        } else {
          slot_3d = new Parallelepiped(smallPCIeSlotSize, `pciSlot_${i}`).getPhongMaterialMesh(matirialOption);
          pci_elem = new Parallelepiped(smallPCIeElemSize, `pciElem_${i}`).getPhongMaterialMesh(matirialOption);
        }
        translateSmallPciItems(slot_3d, pci_elem, i);
      }
      
      this.notThermalElements.push(slot_3d);
      this.notThermalElements.push(pci_elem);
      this.scene.add(slot_3d);
      this.scene.add(pci_elem);
    }

    function translatePciBigItems(slot_3d, pci_elem, i) {
      slot_3d.translateX((motherBoard.size.x_len - bigPCIeSlotSize[0]) / 2 - 4.2);
      slot_3d.translateY((motherBoard.size.y_len + bigPCIeSlotSize[1]) / 2);
      slot_3d.translateZ((motherBoard.size.z_len - bigPCIeSlotSize[2]) / 2 - 9 - 6.8 - (i * gap));

      pci_elem.translateX((motherBoard.size.x_len - bigPCIeElemSize[0]) / 2);
      pci_elem.translateY((motherBoard.size.y_len + bigPCIeElemSize[1]) / 2 + bigPCIeSlotSize[1]);
      pci_elem.translateZ((motherBoard.size.z_len - bigPCIeSlotSize[2]) / 2 - 9 - 6.8 - (i * gap));
    }

    function translateSmallPciItems(slot_3d, pci_elem, i) {
      slot_3d.translateX((motherBoard.size.x_len - smallPCIeSlotSize[0]) / 2 - 4.2);
      slot_3d.translateY((motherBoard.size.y_len + smallPCIeSlotSize[1]) / 2);
      slot_3d.translateZ((motherBoard.size.z_len - smallPCIeSlotSize[2]) / 2 - 9 - 6.8 - (i * gap));

      pci_elem.translateX((motherBoard.size.x_len - smallPCIeElemSize[0]) / 2);
      pci_elem.translateY((motherBoard.size.y_len + smallPCIeElemSize[1]) / 2 + smallPCIeSlotSize[1]);
      pci_elem.translateZ((motherBoard.size.z_len - bigPCIeSlotSize[2]) / 2 - 9 - 6.8 - (i * gap));
    }
  }

  addTest3DText() {
    const loader = new FontLoader();
    loader.load('https://cdn.jsdelivr.net/npm/three@0.132.2/examples/fonts/helvetiker_regular.typeface.json', (font) => {
      const geometry = new TextGeometry('Hello!', {
        font: font,
        size: 3,
        depth: 0.2,
      });
      const material = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const text = new THREE.Mesh(geometry, material);
      this.scene.add(text);
    });
  }

  getColor(temp, minTemp, maxTemp) {
    if(temp > maxTemp) maxTemp = temp;
    if(temp < minTemp) minTemp = temp;
    console.log({temp, minTemp, maxTemp});
    
    let normalizedTemp = Math.max(0, Math.min(1, (temp - minTemp) / (maxTemp - minTemp)));
    normalizedTemp = Math.round(normalizedTemp * 1000)/1000
    let r, g, b;
    console.log(normalizedTemp);
    
    if (normalizedTemp <= 0.333) {
      const t = normalizedTemp / 0.333;
      r = 0;
      g = Math.round(255 * t);
      b = Math.round(255 * Math.abs(1 - t));
    } else if (normalizedTemp <= 0.666) {
      const t = (normalizedTemp - 0.333) / 0.333;
      r = Math.round(255 * Math.abs(t));
      g = 255;
      b = 0;
    } else {
      const t = (normalizedTemp - 0.666) / 0.333;
      r = 255;
      g = Math.round(255 * Math.abs(1 - t));
      b = 0;
    }
    
    const toHex = (value) => {
      const hex = value.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    
    const result = parseInt(`0x${toHex(r)}${toHex(g)}${toHex(b)}`);
    if (isNaN(result)) {
      return 0xffffff;
    } else {
      return result;
    }
  }
}

export { SceneManager };