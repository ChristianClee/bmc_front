/*eslint-disable*/
import { Size } from './functions'

export function canvasPicture(
  outerThis, // this
  pagePath,  // page
  canvas,   // canvas
  { pixelSize,
    pixelBorder
  },
  img
){
  

  class MyMath {
    static random(one, two){
      // this method returns random value between min and max values including number after point
      const min = Math.min(one, two)
      const max = Math.max(one, two)
  
      const startFloatLength = this._getLength(one)
      const finishFloatLength = this._getLength(two)
      const maxFloatLength = Math.max(startFloatLength, finishFloatLength)
      const floatIndex = 10 ** maxFloatLength
      
      const resultFloat = Math.random() * (max - min) + min
      const result = Math.round(resultFloat * floatIndex) / floatIndex
      return result
    }
    static _getLength(number){
      const floatValue = `${number}`.split('.')[1]
      const floatLength = floatValue ? floatValue.length : 0
      return floatLength
    }
  }
  class Particle{
    constructor(canvasThis, color, x, y){
      this.canvasThis = canvasThis
      this._ctx = canvasThis.ctx
      this._canvasWidth = canvas.width
      this._canvasHeight = canvas.height
      this._canvasGap = canvasThis.pixelSize
      this._canvasBorder = canvasThis.pixelBorder
      this._size = this._getSize()
      this._color = color
      this._originX = x
      this._originY = y
      this._mouseX = canvasThis.mouse.x
      this._mouseY = canvasThis.mouse.y
      this._dx = 0
      this._dy = 0
      this._angle = 0
      this._distance = 0
      this._force = 0
      this._distance = 0
      this._vx = 0
      this._vy = null
      this._radius = canvasThis.mouse.radius
      this._friction = MyMath.random(1.2, 0.1)
      this._easy = MyMath.random(0.01, 0.07)
      this._gorizontal = 'gorizontal'
      this._vertical = 'vertival'

      this._sign = canvasThis.sign
  
      this.x = this._getRandomPosition(this._gorizontal) 
      this.y = 0


    }
    drawRect(){
      this._ctx.fillStyle = this._color
      this._ctx.fillRect(this.x, this.y, this._size, this._size)
      // this._ctx.fillRect(this._originX, this._originY, this._size, this._size)
    }
    update(mouseX, mouseY, sign){
      this._dx = mouseX - this.x                                    // *it defines kathet on X axis
      this._dy = mouseY - this.y                                    // *it defines cathet on Y axis
      this._distance = Math.sqrt(this._dx ** 2 + this._dy ** 2)     // * it defines gipothenuse between two cathets via Piphagir formula, if delete Math.sqrt that can boost algorithm but then it will need to increase radius in itself square value for dastinate the same result
      this._force = - this._radius / this._distance                 // * it defines power 
  
      if(this._distance < this._radius){                           
        this._angle = Math.atan2(this._dy, this._dx)                // * atan2 culculates the angle between line (that has coordinates x1 = 0, y1 = 0, x2 = positive width, y2 = 0) and the ray that was gone from (0,0) to specified point. first argumetn is Y second is X
        this._vx += this._force * Math.cos(this._angle)
        this._vy += this._force * Math.sin(this._angle)
      }

      if(this._friction >= 1){ 
        if(this._vx == 0 || this._vy == 0){
         this._friction = 0.99
        }
      }

      if(this._vx){
        this.y += (this._vy *= this._friction) + (this._originY - this.y) * this._easy
      }else{
        this.y += (this._originY - this.y)
      }
      this.x += (this._vx*=this._friction) + (this._originX - (this.x * sign)) * this._easy


      if(this.canvasThis.sign === 1){
        const y = Math.round(this.y)
        const x = Math.round(this.x)
        const dif = 5
        if(y == this._originY + dif || y == this._originY - dif) { 
          this.y = this._originY
        }
        if(x == this._originX + dif || x == this._originX - dif){
          this.x = this._originX
        } 
        // const y = Math.round(this.y)
        // const x = Math.round(this.x)
        // const dif = 5
        // if(y == this._originY + dif || y == this._originY - dif) { 
        //   this.y = this._originY
        //   this.x = this._originX
        // }
        // if(x == this._originX + dif || x == this._originX - dif){
        //   this.y = this._originY
        //   this.x = this._originX
        // } 
  
        // const dy = Math.round(this.y) - this._originY 
        // const dx = Math.round(this.x) - this._originX
        // const range = Math.sqrt(dy ** 2 + dx ** 2)
        // const dif = 5
        // if(range < dif){
        //   this.y = this._originY
        //   this.x = this._originX
        // } 
      }
    }



    _getRandomPosition(axis){
      switch(axis){
        case this._gorizontal:
          return MyMath.random(0, this._canvasWidth * -1)
        case this._vertical:
          return MyMath.random(0, this._canvasHeight)
        default:
          return 0 
      }
    }
    _getSize(){
      switch(true){
        case this._canvasGap <= 1:
          return 1;
        case this._canvasGap - this._canvasBorder <= 0:
          return 1;
        default:
          return this._canvasGap - this._canvasBorder
      }
    }

  }
  class Picture{
    constructor(pixelSize = 1, pixelBorder = 0, img){
      this._listenMouse(canvas)
      this.ctx         = canvas.getContext('2d')

      this.pixelSize   = pixelSize
      this.pixelBorder = pixelBorder
      this.particles   = []
      this.mouse       = {
        x: -1000,
        y: -1000,
        radius: window.innerWidth / 7
      }
      this.img = img
      this.sign = 1
      this.close = false
    }
    isScreensavePath(){
      return outerThis.$route.path === pagePath
    }
    drawRect(color){
      this.ctx.fillStyle = color
      this.ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    drawImage(){
      const {startX, startY, width, height} = this._getCenterCoordin()
      this.ctx.drawImage(this.img, startX, startY, width, height)
    }
    separateByPacricle = () =>{
      this.particles = []
      const width =  canvas.width
      const height = canvas.height

      const listBit = this.ctx.getImageData(0, 0, width, height).data
      
      for(let y = 0; y < height; y += this.pixelSize){
        for(let x = 0; x < width; x += this.pixelSize){
          const color = this._getColor(x, y, width, listBit)
          if(color){
            const particle = new Particle(this, color, x, y)
            this.particles.push(particle)
          }
        }
      }
    }
    drawParticules(){
      
      if(!this.particles.length) return
      this.particles.forEach((particle, index) => {
  
        particle.update(this.mouse.x, this.mouse.y,  this.sign)
        particle.drawRect()
      })
    }
    cleanPicture(){
      this.ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    _getColor(x, y, width, listBit){
      // console.log('this')
      const index = (y * width + x) * 4
      const red = listBit[index]
      const green = listBit[index + 1]
      const blue = listBit[index + 2]
      const alpha = Math.round(listBit[index + 3] / 255 * 100) / 100
      if(alpha != 0){
        return `rgba(${red}, ${green}, ${blue}, ${alpha})`  
      }else{
        return false
      }
      
    }
    _listenMouse(canvas){
      window.onmousemove = (e) => {
        const rect = canvas.getBoundingClientRect()
        const letfMargin = rect.left
        const topMargin = rect.top
        const leftBorder = canvas.clientLeft
        const topBorder = canvas.clientTop
        
        
        const mouse_x = e.clientX - letfMargin - leftBorder
        const mouse_y = e.clientY - topMargin - topBorder
        
        if(60 > mouse_x || rect.width - 60 < mouse_x){
          this.mouse.x = -1000
        }else{
          this.mouse.x = e.clientX - letfMargin - leftBorder
        }

        if(60 > mouse_y || rect.height - 60 < mouse_y){
          this.mouse.y = -1000
        }else{
          this.mouse.y = e.clientY - topMargin - topBorder
        }
      }
    }
    _getCenterCoordin(){
      const minSize = Math.min(canvas.width, canvas.height)
      const width = minSize
      const height = Math.round(minSize / 1.7)
      const startX = Math.round((canvas.width - width)/2)
      const startY = Math.round((canvas.height - height)/2)
      
      return {startX, startY, width, height}
    }
    test =()=>{
      console.log(this)
    }
  }

  const picture = new Picture(pixelSize, pixelBorder, img)
  /* This part of code determine size of canvas and 
  redetermine it after the change width or height of display */
  const size = new Size(canvas, outerThis, pagePath, picture)
  canvas.width = size.getSize('width')
  canvas.height = size.getSize('height')
  size.listenResize()
  
  

  return picture
}

// return 
// const canvas      = document.getElementById('canvas')
// canvas.width      = 900
// canvas.height     = 450
// // const pathImage   = './img/cyberPunk.jpg'
// const pathImage   = './img/Logo-ZVZ_white.png'
// const pixelSize   = 8
// const pixelBorder = 1











// function animation(background){
//   picture.cleanPicture()
//   picture.drawRect(background)
//   picture.drawParticules()
//   requestAnimationFrame(() => animation(background)) // ! turn on animation
//   // setTimeout(animation,200)
// }
// declaration ==========================================================================================

// implementation  ======================================================================================
// const img = new Image()
// img.src = pathImage
// const picture = new Picture(canvas, pixelSize, pixelBorder)

// // * async operation
// img.onload = () => {
//   picture.drawImage(img)
//   picture.separateByPacricle()  
//   /// picture.drawParticules()
//   animation('black')
// }
// implementation  ======================================================================================




