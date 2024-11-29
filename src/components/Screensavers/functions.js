/*eslint-disable*/ 

export class Size{
  constructor(canvas, outerThis, pagePath, picture){
    this.canvas = canvas
    this.outerThis = outerThis
    this.pagePath = pagePath
    this.picture = picture
    this._flag = true
    this._timeout = undefined
    
  }
  listenResize(){
    
    window.addEventListener('resize', this._calcResize)
  }
  _calcResize = () => {
    // condition checks if user in specify page or not, if not the "resize" event will be deleted
    const condition = this.outerThis.$route.path === this.pagePath
    if(condition){
      this._delayResize(100)    
    } else {
      window.removeEventListener('resize', this._calcResize)
    }
  }
  _delayResize = (delay) => {
    if(this._flag){
      this._flag = false
      this._timeout = setTimeout(this._setCanvasSize, delay)
    }else{
      clearTimeout(this._timeout)
      this._timeout = setTimeout(this._setCanvasSize, delay)
    }
  }
  _setCanvasSize = () => {
    this._flag = true
    this.canvas.width  = this.getSize('width')
    this.canvas.height = this.getSize('height')
    this.picture.drawImage()
    this.picture.separateByPacricle()
  }
  getSize(type) {
    switch(type){
      case 'width':
        return Math.round(this.canvas.getBoundingClientRect().width);
      case 'height':
        return Math.round(this.canvas.getBoundingClientRect().height);
      default:
        return canvas.getBoundingClientRect()
    }
  }
}