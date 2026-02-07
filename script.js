let highestZ = 1;

class Paper {
  holdingPaper = false;
  prevMouseX = 0;
  prevMouseY = 0;
  mouseX = 0;
  mouseY = 0;
  currentPaperX = 0;
  currentPaperY = 0;
  rotation = Math.random() * 30 - 15;

  init(paper) {
    // Pointermove for all inputs (mouse & touch)
    document.addEventListener('pointermove', (e) => {
      if (!this.holdingPaper) return;

      this.mouseX = e.clientX;
      this.mouseY = e.clientY;

      const deltaX = this.mouseX - this.prevMouseX;
      const deltaY = this.mouseY - this.prevMouseY;

      this.currentPaperX += deltaX;
      this.currentPaperY += deltaY;

      this.prevMouseX = this.mouseX;
      this.prevMouseY = this.mouseY;

      // Using requestAnimationFrame for high-performance rendering
      requestAnimationFrame(() => {
        paper.style.transform = `translate3d(${this.currentPaperX}px, ${this.currentPaperY}px, 0) rotateZ(${this.rotation}deg)`;
      });
    });

    paper.addEventListener('pointerdown', (e) => {
      this.holdingPaper = true;
      paper.style.zIndex = highestZ++;
      
      this.prevMouseX = e.clientX;
      this.prevMouseY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
      this.holdingPaper = false;
    });
  }
}

const papers = Array.from(document.querySelectorAll('.paper'));
papers.forEach((paper) => {
  const p = new Paper();
  p.init(paper);
});