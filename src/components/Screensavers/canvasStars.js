/*eslint-disable*/
export function canvasStars(outerThis, pagePath, refName){
  let canvas = outerThis.$refs[refName]                         
  let w = canvas.width = canvas.getBoundingClientRect().width    
  let h = canvas.height = canvas.getBoundingClientRect().height
  let ctx = canvas.getContext('2d')
  window.addEventListener("resize", calcResize)

  function getSize(type) {
    switch(type){
      case 'width':
        return canvas.getBoundingClientRect().width;
      case 'height':
        return canvas.getBoundingClientRect().height;
      default:
        return canvas.getBoundingClientRect()
    }
  }
  function calcResize(){
    // condition checks if user in specify page or not, if not the "resize" event will be deleted
    const condition = outerThis.$route.path === pagePath
    if(condition){
      w = canvas.width  = getSize('width')
      h = canvas.height = getSize('height')  
    } else {
      window.removeEventListener("resize", calcResize)
    }
  }
  class StarsItem{
    constructor(){
      this.startSpeed = 2
      this.startAriaPlace = 90
      this.x = this._startPosition(w)
      this.y = this._startPosition(h)
      this.velocityX = this._getVelocity
      this.velocityY = this._getVelocity
      this.properties = {
        // color       : 'rgba(40,20,255)',
        color       : 'rgba(70, 120, 255, 1)',
        radius      : 2.5,
      }
    }
    _startPosition(axis){
      const aria = axis / this.startAriaPlace
      const center = axis / 2 - aria / 2
      return Math.random() * aria + center
    }
    get _getVelocity(){
      return (Math.random() * (this.startSpeed * 2) - this.startSpeed)
    }

    boostVelocity(speed){
      if(this.velocityX < 0){
        this.velocityX -= speed
      }else if(this.velocityX > 0){
        this.velocityX += speed
      }
      if(this.velocityY < 0){
        this.velocityY -= speed
      }else if(this.velocityY > 0){
        this.velocityY += speed
      }
    }

    decelerationVelocity(speed){
      if(this.velocityX < 0){
        this.velocityX += speed
      }else if(this.velocityX > 0){
        this.velocityX -= speed
      }
      if(this.velocityY < 0){
        this.velocityY += speed
      }else if(this.velocityY > 0){
        this.velocityY -= speed
      }
    }

    reDrow(){
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.properties.radius, 0, Math.PI * 2);
      ctx.closePath()
      ctx.fillStyle = this.properties.color
      ctx.fill()
    }

    position(limiterRightX = 0, limiterLeftX = 0, limiterUpY = 0, limiterDownY = 0 ){
      const nextPositionX = this.x + this.velocityX
      const nextPositionY = this.y + this.velocityY

      const isOwerRightX = nextPositionX > w - limiterRightX 
      const isOwerDownY = nextPositionY > h - limiterDownY

      const isOwerLeftX = this.x + this.velocityX < limiterLeftX
      const isOwerUpY = this.y + this.velocityY < limiterUpY
      
      const conditionX = isOwerRightX && this.velocityX > 0 || isOwerLeftX && this.velocityX < 0
      const conditionY = isOwerDownY && this.velocityY > 0 || isOwerUpY && this.velocityY < 0

      conditionX ? this.velocityX *= -1 : this.velocityX;
      conditionY ? this.velocityY *= -0.25 : this.velocityY;
      this.x += this.velocityX
      this.y += this.velocityY
    }
  }
  class EngineStars{
    constructor(){
      this.stopIngine  = false;
      this.pacticles   = [];
      this.countFrame  = 0;
      this.properties  = {
        bg             : {
                            color: 'rgba(12,32,43,0)',
                            fillFlag: false,
                            rate: 0,
                          },
        line:{
          widthLine      : 1,
          colorLine      : '40,20,255'
        },
         
        count          : 100,
        lineLength     : 150,
      };
      this._speedRise = 0.01
      this.slowStop = false;
      this.slowStart = false;
      this.increaseCount = 0.3;
      this.borderLeft = 70;
      this.borderRight = 70;
      this.borderUp = 0;
      this.borderDown = 0; 
    }
    _reDrawBackground(){
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = this.properties.bg.color
      if(this.properties.bg.fillFlag){
        this.test(this.properties.bg.rate)
      }
      ctx.fillRect(0, 0, w, h)
    }
    setSlowStop(deceleration ,deley){
      setTimeout(()=> {
        this.slowStart = false
        this.slowStop = true
        this._speedRise = deceleration
      }, deley * 1000)
      
    }
    setSlowStart(boost, deley){
      setTimeout(()=>{
        this.slowStart = true;
        this.slowStop = false;
        this._speedRise = boost
      },deley * 1000)
    }
    test(rate){
      const colorArr = this.properties.bg.color.split(',')
      let number = parseFloat(colorArr.slice(-1,).join())
      
      number += rate
      colorArr[3] = `${number})`
      this.properties.bg.color = colorArr.join(',')

      if (0 > number || number > 1) {
        this.properties.bg.fillFlag = false
        number = Math.round(number)
        colorArr[3] = `${number})`
        this.properties.bg.color = colorArr.join(',')
      }
    }
    setIncreaseCount(value, deley){
      setTimeout(() => {
        this.increaseCount = value;
      }, deley * 1000)
      
    }
    setBorder(limiter, deley){
      const halfLimiter = Math.round(limiter / 2)
      const halfW = Math.round(w / 2)
      const halfH = Math.round(h / 2)
      setTimeout(() => {
        this.borderLeft = halfW - halfLimiter 
        this.borderRight = halfW - halfLimiter
        this.borderUp = halfH - halfLimiter
        this.borderDown = halfH - halfLimiter
      }, deley * 1000)
      
    }
    _reDrawParticles(){
      for(let i of this.pacticles){
        if(this.slowStop){
          i.decelerationVelocity(this._speedRise)
        }
        if(this.slowStart){
          i.boostVelocity(this._speedRise)
        }
        i.reDrow()
        i.position(this.borderRight, this.borderLeft, this.borderUp, this.borderDown)
      }
    }
    _drawLines(){
      let x1, y1, x2, y2, length, opacity;
      for(let i of this.pacticles){
        for(let j of this.pacticles){
          x1 = i.x
          y1 = i.y
          x2 = j.x
          y2 = j.y
          length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
          if(length < this.properties.lineLength){
            opacity = 1 - length/this.properties.lineLength
            ctx.lineWidth = this.properties.line.widthLine;
            ctx.strokeStyle = `rgba(${this.properties.line.colorLine},${opacity})`;
            ctx.beginPath();
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
            ctx.closePath()
            ctx.stroke()
          }
        }
      }
    }
    fonFill(during, deley, direction = 1){
      const condition = direction === 1 || direction === -1
      direction =  condition ? direction : 1
      setTimeout( () => {
        const rate = direction / (during * 60)
        this.properties.bg.fillFlag = true
        this.properties.bg.rate = rate
      }, deley * 1000)
    }
    get stopLoop(){
      const isPathIgnore = outerThis.$route.path !== pagePath
      return isPathIgnore || this.stopIngine
    }
    _increaseCountFrame(increase){
      if(increase < 0 && this.countFrame > this.properties.count ){
        this.countFrame = Math.floor(this.countFrame)
      }
      if(increase > 0 && this.countFrame < 0){
        this.countFrame = Math.ceil(this.countFrame)
      }

      const isPropertiesCount = 0 <= this.countFrame && this.countFrame <= this.properties.count ;
      
      if(isPropertiesCount && !this.slowStop){
        this.countFrame = Math.round((this.countFrame + increase) * 100 )/100
      }
      this._starsItem()

      
    }
    stop(deley){
      const inner = () => {
        this.stopIngine = true
      }
      typeof deley === 'number' ? setTimeout( inner, deley * 1000) : inner
    }
    _starsItem(){
      if(Math.floor(this.countFrame) > this.pacticles.length){
        this.pacticles.push(new StarsItem())
    }else{
      if(Math.floor(this.countFrame) < this.pacticles.length){
        this.pacticles.pop()
      }
      
    }
    }

    init() {
      // for(let i = 0; i < this.properties.count; i ++){
      //   this.pacticles.push(new StarsItem())
      // }
      this._loop()
    }
    _loop = () => {
      if( this.stopLoop ) return
      this._increaseCountFrame(this.increaseCount)
      this._reDrawBackground()
      this._drawLines()
      this._reDrawParticles()
      requestAnimationFrame(this._loop)
    }
  }
  return EngineStars
}
