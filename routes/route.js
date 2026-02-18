const fs = require("fs")

const requestHandler = function (req, res){
    const url = req.url;
    const method = req.method;
 
    if(url === "/"){
     res.setHeader("Content-type","text/html")
     res.write(`
     
  <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <title>Home</title>
  </head>
  <body>
      <h1>Home</h1>
      <li><a href="/">Home</a></li>
          <br>
      <li><a href="valores">Valores</a></li>
          <br>
      <li><a href="skills">Skills</a></li>
          <br>
      <li><a href="proyectos">Proyectos</a></li>
          <br>
      <li><a href="contacto">Contacto</a></li> 
      </style>
      <br>
      <h1>Sobre mí</h1>
         <p class="texto">Hola, mi nombre es Oliver Taveras Méndez, tengo 20 años y soy nacido y criado en Santo Domingo,
          mis hobbies son el programar, me gusta aprender cosas nuevas, jugar Basketball, a videojuegos y
          escuchar música sobre todo.</p>
  
          <p class="texto">Actualmente manejo un poco de Phyton y C# en Windows Forms, pero estoy dispuesto a aprender más en 
          este mundo de la programación, actualmente mi nuevo objetivo es el diseño de paginas web, sé cosas
          básicas, sin embargo, estoy emocionado por lo que podría llegar a hacer y aprender en un futuro.
         </p>
      </div>
  </body>
  </html>
  
  `);
  
  res.end();
 
   }else if(url === "/contacto" && method === "GET"){
     res.setHeader("Content-type","text/html")
     res.write(`
     
  <!DOCTYPE html>
 <html lang="en">
 <head>
     <meta charset="UTF-8">
     <title>Contacto</title>
 </head>
 <body>
     <h1>Contacto</h1>
     <form action = "/contacto" method = "POST">
         <label for="Nombre:">Nombre:</label>
         <input type="text" placeholder="Escribe tu nombre" name="nombre" id="nombre">
           <br><br>
         <label for="correo">Apellido:</label>
         <input type="text" placeholder="Escribe tu apellido" name="apellido" id="apellido">
           <br><br>
         <label for="correo">Correo:</label>
         <input type="text" placeholder="Escribe tu correo" name="correo" id="correo">
           <br><br>
         <label for="correo">Sexo:</label>
         <label><input id="sexo" type="radio" name="masculino-femenino" value="masculino"> Masculino
         <label><input id="sexo" type="radio" name="femenino-masculino" value="femenino"> Femenino
           <br><br>
           <label for="correo">Servicio:</label>
           <input type="text" name="servicio" id="servicio">
           <br><br><br>
         <button type="submit" value="Enviar">Send</button>
     </form>
 </body>
 </html>
  
  `);
 
  
  res.end();
 
}else if(url === "/contacto" && method === "POST"){
  res.setHeader("Content-type","text/html")
  res.write(`
  
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Contacto</title>
</head>
<body>
  <h1>Aqui llego el mensaje por POST</h1>
</body>
</html>

`);

 
res.end();

}else if(url === "/skills"){
     res.setHeader("Content-type","text/html")
     res.write(`
     
     <!DOCTYPE html>
     <html lang="en">
     <head>
         <meta charset="UTF-8">
         <title>Habilidades</title>
     </head>
     <body>
         <h1>Mis habilidades en Programación</h1>
         <table class="default">
         <tr>
             <th>Habilidad</th>
             <th>Valoración</th>
         </tr>
         <tr>
             <td>C#</td>
             <td>3</td>
         </tr>
         <tr>
             <td>Java</td>
             <td>2</td>
         </tr>
         <tr>
             <td>HTML</td>
             <td>3</td>
         </tr>  
         <tr>
             <td>Python</td>
             <td>4</td>   
         </tr>
         
     </body>
     </html>
     
  
  `);
 
  
  res.end();
 
 }else if(url === "/valores"){
     res.setHeader("Content-type","text/html")
     res.write(`
     
     <!DOCTYPE html>
     <html lang="en">
     <head>
         <meta charset="UTF-8">
         <title>Valores</title>
     </head>
     <body>
         <h1>Valores</h1>
         <h3>Paciencia</h3>
           <p>Soy una persona paciente, tolerante sobre todas las cosas, no importa si  alguien no sabe hacer 
             x o y cosa, siempre trato de ayudar a esa persona en lo que pueda sin importar cuántas veces sean.</p>
           <br>
         <h3>Empatia</h3>
           <p>Siempre trato de ponerme en los zapatos del otro y entender sus problemas, y así buscando una solución
             adecuada siempre.</p>
           <br>
         <h3>Gratitud</h3>
           <p>Soy una persona agradecida sobre todas las cosas, siempre llevo en cuenta quién hizo algo bueno
             por mí, para así devolverle el favor con todo el gusto.
           </p>
     </body>
     </html>
     
  `);
 
  
  res.end();
 
 }else if(url === "/proyectos"){
     res.setHeader("Content-type","text/html")
     res.write(`
     
     <!DOCTYPE html>
 <html lang="en">
 <head>
     <meta charset="UTF-8">
     <title>Proyectos</title>
 </head>
 <body>
     <h1>Mis proyectos</h1>
     <em><h3>Facebook</h3></em>
       <p>Todos conocemos Facebook, siendo esta una de las redes sociales mas populares desde muchos años,
         soy quien supervisa la página junto a un equipo de personas, exactamente soy quien se encarga del
         diseño de la pagina, también me encargo de encontar errores en dicha página.
       </p>
       <br>
     <em><h3>Twitter</h3></em>
        <p>Con Twitter hago algo similar a Facebook, estoy involucrado en todo lo que tenga que ver con el 
         diseño de la página, siendo parte importante también por evaluar los errores de códigos en dicha
         página, sin olvidar que también me encargo de las diferentes actualizaciones del sitio.
        </p>
       <br>
     <em><h3>Youtube</h3></em>
        <p>Así como en Facebook y Twitter, Youtube es una de las compañías más famosas del mundo, también ahí me 
         encargo del diseño de la página web de Youtube, administro cada actualización y me encargo 
         de encontrar errores en el código de la web.
        </p>
 </body>
 </html>
 
     
  
  `);
 
  
  res.end();
 
   }else{
     res.setHeader("Content-type","text/html")
     res.write(`
     
  <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <title>404</title>
  </head>
  <body>
  <header>
  </header>
 
  <main>
    <h1>404 not found</h1>
 
  </main>
 
  </body>
  </html>
  
  `);
  res.statusCode = 404;
  res.end();
   }
 
 
};

 module.exports = requestHandler;