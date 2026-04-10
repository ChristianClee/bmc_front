/*eslint-disable*/
class MyCanvas {
  static setStartOptions(canvas) {
    this._setStartStiles(canvas);
  }

  static _setStartStiles(canvas) {
    this._setParenStiles(canvas);
    this._setCanvasStiles(canvas);
    this.setSizeCanvas(canvas);
  }

  static _setCanvasStiles(canvas) {
    canvas.style.cssText = `
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
    `;
  }

  static _setParenStiles(canvas) {
    const parent = canvas.parentElement;
    const parentPosition = window.getComputedStyle(parent).position;
    const isStaticPosition = parentPosition === 'static';
    
    if (isStaticPosition) {
      parent.style.cssText = `
        position: relative;
      `;
    }
  }

  static setSizeCanvas(canvas) {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
  }
}

export { MyCanvas };