let paleta;
let caos = 0;
let caminantes = [];
let cantidad = 5; // se puede modificar para mas o menos densidad
let velocidadOndaGlobal = 0.04;

function preload() {
  let imagenPaleta = loadImage('img/paleta.png');
  paleta = new Paleta(imagenPaleta);
}

function setup() {
  createCanvas(800, 600);
  background(255);
  strokeWeight (3);
  // ciclo for para sumar caminantres 
  for (let i = 0; i < cantidad; i++) {
    caminantes.push(new Caminante(paleta, velocidadOndaGlobal));
  }
}

function draw() {
  // esto para que el caos sea random (en el sentido direccional)
  let caos = random (1); 
  for (let c of caminantes) {
    c.mover(caos);
    c.dibujar();
  }
}

function mousePressed() {
  let nuevoGrosor = random(1, 7 );
  strokeWeight(nuevoGrosor);
  for (let c of caminantes) {
    c.cambiarGrosor(nuevoGrosor);
  }
}

function doubleClicked() {
  background(255); 
}

function keyPressed() {
  if (key === ' ') { // Si se presiona el espacio
    if (velocidadOndaGlobal === 0.04) {
      velocidadOndaGlobal = 0.01; // Onda mucho más abierta y sutil
    } else {
      velocidadOndaGlobal = 0.04; // Volver a la curva original
    }
    
    // Le avisamos a todos los caminantes que actualicen su velocidad de onda
    for (let c of caminantes) {
      c.cambiarCurvatura(velocidadOndaGlobal);
    }
  }
}
class Paleta {
  constructor(imagen) {
    this.imagen = imagen;
  }
  darColor() {
    let x = int(random(this.imagen.width));
    let y = int(random(this.imagen.height));
    return this.imagen.get(x, y);
  }
}