<!-- eslint-disable -->
<template>
  <div class="canvas" ref="canvas">
    <svg class="svgContainer" id="svgContainer">
    </svg>
    <div ref="one">
      <SvgContainer>
        <StarIcon/>
      </SvgContainer>
    </div>

    <div ref="two">
      <SvgContainer>
        <StarIcon/>
      </SvgContainer>
    </div>

    <div ref="three">
      <SvgContainer>
        <StarIcon/>
      </SvgContainer>
    </div>

    <div ref="four">
      <SvgContainer>
        <StarIcon/>
      </SvgContainer>
    </div>

    <div ref="five">
      <SvgContainer>
        <StarIcon/>
      </SvgContainer>
    </div>
  
  </div>
</template>

<script>
/*eslint-disable*/ 
import SvgContainer from './SvgContainer.vue'
import ShareIcon from './icons/ShareIcon.vue'
import DataBaseIcon from './icons/DataBaseIcon.vue'
import WifiIcon from './icons/WifiIcon.vue'
import WorldIcon from './icons/WorldIcon.vue'
import StarIcon from './icons/Star.vue'

  export default {
    name:'',
    mixins: [],
    components:{ SvgContainer, ShareIcon, DataBaseIcon, WifiIcon, WorldIcon, StarIcon  },
    props:{
      callbackContainer:{
        type: Object,
        required: false,
      }
    },
    computed:{},
    watch:{},
    methods:{},
    data(){
      return {
        isStopEngine: false
      };
     },
    created(){},
    mounted(){
      // const iconsInitPosition = []

      class Icon{
        constructor(refContainer, parentContainer){
          this.refContainer = refContainer;
          this.refContainer.style.position= 'absolute'
          this.parentContainer = parentContainer;
          this.width = this.refContainer.getBoundingClientRect().width;
          this.height = this.refContainer.getBoundingClientRect().height;

          this.parentWidth = parentContainer.getBoundingClientRect().width;
          this.parentHeiht = parentContainer.getBoundingClientRect().height;
          // this.initRef()
          this.x
          this.y
          this.speedX = 0
          this.speedY = 0
          this.rotate = 0
        }
        set setY(number){
          this.y = number
          this.refContainer.style.top = `${this.y}px`
        }
        set setX(number){
          this.x = number
          this.refContainer.style.left = `${this.x}px`
        }
        set setRotate(number){
          this.rotate = number
          this.refContainer.style.transform = `rotate(${this.rotate}deg)`
        }
      }

      class Scene{
        constructor(canvas){
          this.canvas = canvas
          this.items = []
          this.lines = []
          this.minSpeed = 0.04
          // this.initPosition()
        }
      setMinSpeed(){
        this.items.forEach((item, index) => {
          if(index % 2){
            item.speedY = this.minSpeed * -1;
          }else{
            item.speedY = this.minSpeed;
          }
        })
      }
      initPosition(){
        // console.log(this.items[0]);
        
        for(let i = 0; i < this.items.length; i++){
          const canvasWidth = this.canvas.getBoundingClientRect().width;
          const canvasHeight = this.canvas.getBoundingClientRect().height;
          const gap = canvasWidth / (this.items.length + 1 );
          for(let i = 0; i < this.items.length; i ++){
            this.items[i].setX = gap* (i+1)
            this.items[i].setY = canvasHeight / 2
          }
        }
      }
      lessSpeed(){
        this.items.forEach(item => {
          const decelerator = 0.008;
          const coef = Math.abs(item.speedY) - decelerator
          const sign = Math.sign(item.speedY)
          if(coef < this.minSpeed){
            item.speedY = this.minSpeed * sign;
            return
          }
          item.speedY = (Math.abs(item.speedY) -  decelerator ) * sign
        })
      }
      render(){
        this.lateralRepulsion()
        // this.eachOtheRepulsion()
        // this.updateLine()
        this.lessSpeed()
        // console.log(this.items[0].speedY);
        
      }
      lateralRepulsion(){
        const canvasSize = this.canvas.getBoundingClientRect();
        const left = canvasSize.left;
        const right = canvasSize.right - left;
        const top = canvasSize.top ;
        const bottom = canvasSize.bottom - top;

        for(let item of this.items){
          let newPositionY = item.y + item.speedY;
          let newPositionX = item.x + item.speedX;
          if(newPositionY > bottom){
            newPositionY = bottom;
            item.speedY = item.speedY * -1;
          }
          if(newPositionY < 0){
            newPositionY = 0;
            item.speedY = item.speedY * -1;
          }
          if(newPositionX > right){
            newPositionX = right
            item.speedX *= -1;
          }
          if(newPositionX < 0){
            newPositionX = 0
            item.speedX *= -1;
          }
            item.setY = newPositionY;  
            item.setX = newPositionX
            // console.log(item.y);
            
        }
      }

      eachOtheRepulsion() {
        for(let i = 0; i < this.items.length; i++) {
          for(let j = i + 1; j < this.items.length; j++) { // начинаем с i+1, чтобы не проверять пару дважды
            
            const topOne = this.items[i].y
            const bottomOne = topOne + this.items[i].height
            const leftOne = this.items[i].x
            const rightOne = leftOne + this.items[i].width 
            
            const topTwo = this.items[j].y
            const bottomTwo = topTwo + this.items[j].height
            const leftTwo = this.items[j].x
            const rightTwo = leftTwo + this.items[j].width;
            
            const intersectY = this._inIntersectionLine(topOne, bottomOne, topTwo, bottomTwo)
            const intersectX = this._inIntersectionLine(leftOne, rightOne, leftTwo, rightTwo)
            

            // Если есть пересечение по обеим осям - объекты столкнулись
            if(intersectX && intersectY) {
              
              // Определяем перекрытие по каждой оси
              const overlapX = Math.min(rightOne, rightTwo) - Math.max(leftOne, leftTwo);
              const overlapY = Math.min(bottomOne, bottomTwo) - Math.max(topOne, topTwo);
              
              // Отталкиваем по той оси, где перекрытие меньше
              if(overlapX < overlapY) {
                // Столкновение по горизонтали
                const isLesZeroOne = this.items[i].speedX < 0
                const isLesZeroTwo = this.items[j].speedX < 0
                if(isLesZeroOne == isLesZeroTwo){
                  const temp = this.items[i].speedX;
                  this.items[i].speedX = this.items[j].speedX
                  this.items[j].speedX = temp
                }else{
                  const temp = this.items[i].speedX
                  this.items[i].speedX = this.items[j].speedX 
                  this.items[j].speedX = temp 
                }

                this.items[i].setX = this.items[i].x + this.items[i].speedX  
                this.items[j].setX = this.items[j].x + this.items[j].speedX 
                
                // Раздвигаем объекты чтобы они не залипали
                // if(leftOne < leftTwo) {
                //   this.items[i].setX = this.items[i].x - overlapX/2;
                //   this.items[j].setX = this.items[j].x + overlapX/2;
                // } else {
                //   this.items[i].setX = this.items[i].x + overlapX/2;
                //   this.items[j].setX = this.items[j].x - overlapX/2;
                // }
              } else {
                // Столкновение по вертикали

                const isLesZeroOne = this.items[i].speedY < 0
                const isLesZeroTwo = this.items[j].speedY < 0
                if(isLesZeroOne == isLesZeroTwo){
                  const temp = this.items[i].speedY
                  this.items[i].speedY = this.items[j].speedY
                  this.items[j].speedY = temp
                }else{
                  const temp = this.items[i].speedY
                  this.items[i].speedY = this.items[j].speedY
                  this.items[j].speedY = temp
                }

                this.items[i].setY = this.items[i].y + this.items[i].speedY
                this.items[j].setY = this.items[j].y + this.items[j].speedY

              }
              
              this.items[i].setRotate = this.items[i].rotate + 10
              this.items[j].setRotate = this.items[j].rotate + 10

            }
          }
        }
      }
      updateLine(){
        let indexLine = 0
        for(let i = 0; i < this.items.length; i ++){
          for(let j = i; j < this.items.length; j ++){
            this.lines[indexLine].setAttribute('x1', this.items[i].x + this.items[i].width / 2  )
            this.lines[indexLine].setAttribute('x2', this.items[j].x + this.items[j].height / 2)

            this.lines[indexLine].setAttribute('y1', this.items[i].y + this.items[i].width / 2)
            this.lines[indexLine].setAttribute('y2', this.items[j].y + this.items[j].height / 2)
            indexLine += 1
          }
        }
        
      }
      
      creadLines(){
        const svg = document.getElementById('svgContainer');
        
        for(let i = 0; i < this.items.length; i ++){
          for(let j = i; j < this.items.length; j ++){
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
              line.setAttribute('x1', 0);
              line.setAttribute('y1', 0);
              line.setAttribute('x2', 0);
              line.setAttribute('y2', 0);
              line.setAttribute('stroke', 'rgb(200,200,255)');
              line.setAttribute('stroke-width', '1');
           svg.appendChild(line)
           this.lines.push(line)
          }
        }
      }

      setSpeedYtoItems(){
        this.items[0].speedY /
        Math.sign(this.items[0].speedY)

        this.items[0].speedY = this._getSpeed(this.items[0].speedY, 1, 1)
        this.items[1].speedY = this._getSpeed(this.items[1].speedY, 1, -1)
        this.items[2].speedY = this._getSpeed(this.items[2].speedY, 1, 1)
        this.items[3].speedY = this._getSpeed(this.items[3].speedY, 1, -1)
        this.items[4].speedY = this._getSpeed(this.items[4].speedY, 1, 1)
      }
      _getSpeed(speedY, speedGap, firstSign, limit = 1){
        if(speedY != 0){
          const sign = Math.sign(speedY)
          if( Math.abs(speedY) + speedGap > limit){
            return limit * sign
          }
          return (Math.abs(speedY) + speedGap) * sign;
        }else{
          return speedGap * firstSign
        }
      }

      _inIntersectionLine(min1, max1, min2, max2) {
        return Math.min(max1, max2) >= Math.max(min1, min2);
      }
      }     
      const one = new Icon(this.$refs.one, this.$refs.canvas)
      const two = new Icon(this.$refs.two, this.$refs.canvas)
      const three = new Icon(this.$refs.three, this.$refs.canvas)
      const four = new Icon(this.$refs.four, this.$refs.canvas)
      const five = new Icon(this.$refs.five, this.$refs.canvas)

      const canvas = new Scene(this.$refs.canvas)
      canvas.items.push(one,two, three, four, five)
      canvas.initPosition()
      canvas.creadLines()
      canvas.setMinSpeed()
      this.callbackContainer.callback = canvas.setSpeedYtoItems.bind(canvas)
      

      function move(){
        canvas.render() 
      }
      

      function start(){
        
        if(this.isStopEngine) return
        
        move()
        window.requestAnimationFrame(start.bind(this))
      }
      start.call(this)
        
    },
    
    destroyed() {
      this.isStopEngine = true
    },
  }
</script>

<style lang='scss' scoped>
  .canvas{
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
  }
  .svgContainer{
    position: absolute;
    top: 0;
    left: 0;
    width: calc(100% + 20px);
    height: calc(100% + 20px);
    // border: 1px solid red;
    
  }

</style>
