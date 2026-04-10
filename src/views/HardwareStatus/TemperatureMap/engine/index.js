/*eslint-disable*/
import { MyCanvas } from './utilites/canvas';
import { ServerVisualizationEngine } from './core/ServerVisualizationEngine';

const thermalMap = (canvas, itemThermalData) => {
  MyCanvas.setStartOptions(canvas);
  ServerVisualizationEngine.container = canvas;
  ServerVisualizationEngine.stopRender = thermalMap;
  ServerVisualizationEngine.itemThermalData = itemThermalData;
  ServerVisualizationEngine.init();
  ServerVisualizationEngine.startAnimate();
};

thermalMap.stopRender = true;

export { thermalMap };