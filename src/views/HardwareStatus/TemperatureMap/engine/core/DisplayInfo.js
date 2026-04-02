/*eslint-disable*/
const buttonsStatus_E = {
  ISTRANSPARENT: 'isTransparent',
  ISROTATESCEN: 'isRotateScene',
};

class DisplayManager {
  static [buttonsStatus_E.ISTRANSPARENT] = { value: false };
  static [buttonsStatus_E.ISROTATESCEN] = { value: true };
  static textContainer = this.getTextContainer();
  static managerPanel = this.getHtmlManagerPanel();

  static getHtmlManagerPanel() {
    const managerPanel = document.createElement('div');

    managerPanel.append(this.getTitle());
    managerPanel.append(this.getButtonsBlock());
    managerPanel.append(this.textContainer);

    setStylesCss();
    return managerPanel;

    function setStylesCss() {
      managerPanel.style.border = '1px solid white';
      managerPanel.style.background = 'rgba(255,255,255,0.2)';

      managerPanel.style.position = 'absolute';
      managerPanel.style.bottom = '10px';
      managerPanel.style.right = '10px';
      managerPanel.style.zIndex = '1';
      managerPanel.style.display = 'block';

      managerPanel.style.width = '300px';
      managerPanel.style.height = '150px';

      managerPanel.style.padding = '0.5rem';

      managerPanel.style.display = 'flex';
      managerPanel.style.flexDirection = 'column';
      managerPanel.style.alignItems = 'center';
      managerPanel.style.gap = '0.5rem';
    }
  }

  static getButtonsBlock() {
    const container = document.createElement('div');
    const btnTransparent = this.getBtn('transparent', buttonsStatus_E.ISTRANSPARENT);
    const btnAvariageTermal = this.getBtn('rotate scene', buttonsStatus_E.ISROTATESCEN);
    container.append(btnTransparent, btnAvariageTermal);
    setStyleCss();
    return container;
    
    function setStyleCss() {
      container.style.display = 'flex';
      container.style.gap = '1rem';
    }
  }

  static setText(text) {
    this.textContainer.textContent = text;
  }

  static getTextContainer() {
    const container = document.createElement('div');
    setStileCss();
    return container;

    function setStileCss() {
      container.style.color = 'white';
      container.style.fontSize = '1.1rem';
      container.style.width = '100%';
      container.style.flexGrow = '1';
      container.style.display = 'flex';
      container.style.alignItems = 'center';
      container.style.justifyContent = 'center';
    }
  }

  static getTitle() {
    const title = document.createElement('div');
    title.textContent = 'Control Panel';
    setStile();
    return title;

    function setStile() {
      title.style.color = 'white';
      title.style.fontSize = '1.2rem';
      title.style.textAlign = 'center';
    }
  }

  static getBtn(text, option) {
    const btn = document.createElement('button');
    setCommonBtnStyleCss();
    this.setClickedStyle(btn, option);
    
    btn.textContent = text;
    this.addClicEvent(btn, option);

    return btn;

    function setCommonBtnStyleCss() {
      btn.style.minWidth = '7rem';
      btn.style.padding = '0.5rem 0.5rem';
      btn.style.border = '1px solid white';
      btn.style.borderRadius = '0.5rem';
      btn.style.color = 'white';
      btn.style.fontSize = '1.1rem';
      btn.style.background = 'transparent';
      btn.style.cursor = 'pointer';
    }
  }

  static setClickedStyle(btn, option) {
    if (this[option].value) {
      this.setActiveBtnStyle(btn);
    } else {
      this.setPassiveBtnStyle(btn);
    }
  }

  static addClicEvent(btn, option) {
    btn.onclick = () => {
      this[option].value = !this[option].value;
      if (this[option].value) {
        this.setActiveBtnStyle(btn);
      } else {
        this.setPassiveBtnStyle(btn);
      }
    };
  }

  static setActiveBtnStyle(btn) {
    btn.style.background = 'gray';
  }

  static setPassiveBtnStyle(btn) {
    btn.style.background = 'transparent';
  }
}

export { DisplayManager };