class Caminante {
  constructor(paleta, velocidadInicial) {
    this.paleta = paleta;
    this.x = random(width);
    this.y = random(height);
    this.px = this.x; 
    this.py = this.y;   
    this.t = 4.5;       
    this.vel = 3;
    this.dir = random(TWO_PI);
    
    this.vidaMax = (300);
    this.vidaActual = this.vidaMax;
    this.colorBase = this.paleta.darColor();

    // --- AGREGADO: Variables para controlar las ondas suaves de Hasper ---
    this.anguloOnda = random(TWO_PI);
    this.velocidadOnda = velocidadInicial;
  }

  dibujar() {
    if (brightness(this.colorBase) < 7) { //para que tome colores base brillantes, se baja si queremos valores oscuros
       this.colorBase = this.paleta.darColor();
    }
    let alpha = map(this.vidaActual, 0, this.vidaMax, 0, 255);
    
    // Creamos el color con la opacidad actual
    let c = color(red(this.colorBase), green(this.colorBase), blue(this.colorBase), alpha);
    
    stroke(c);
    strokeWeight(this.t); 
    line(this.px, this.py, this.x, this.y);
    
    this.px = this.x;
    this.py = this.y;
  }

  mover(caos) {
    // --- MODIFICADO: Suma una oscilación senoidal pura para imitar las ondas de la obra ---
    let fuerzaGiro = lerp(0.01, 0.08, caos); 
    this.dir += sin(this.anguloOnda) * fuerzaGiro;
    this.anguloOnda += this.velocidadOnda;

    this.x += this.vel * cos(this.dir);
    this.y += this.vel * sin(this.dir);

    this.vidaActual -= 1;

    if (this.vidaActual <= 0 || this.x > width || this.x < 0 || this.y > height || this.y < 0) {
      this.resetear();
    }
  }

  resetear() {
    this.x = random(width);
    this.y = random(height);
    this.px = this.x;
    this.py = this.y;
    this.vidaActual = this.vidaMax;
    this.colorBase = this.paleta.darColor();

    // --- AGREGADO: Reinicia el ángulo de la onda ---
    this.anguloOnda = random(TWO_PI);
  }

  cambiarGrosor(g) {
    this.t = g;
  }
  cambiarCurvatura(nuevaVelocidad) {
    this.velocidadOnda = nuevaVelocidad;
    }
}