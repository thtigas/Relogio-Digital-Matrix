function updateClock(){

  const now = new Date();//* Pega a hora atual do sistema *//

  //* Extrai horas, minutos e segundos *//

           let h = now.getHours().toString().padStart(2, '0');

           let m = now.getMinutes().toString().padStart(2, '0');

           let s = now.getSeconds().toString().padStart(2, '0');


  //* Monta a string do tempo *//

          const timeString = `${h}:${m}:${s}`;

 //* Joga o valor dentro do html *//
 
          document.getElementById('display').textContent = timeString;

}

//* Executa a função a cada 1000 milissegundos ( 1 segundo) *//

         setInterval(updateClock, 1000);

//* Chama uma vez ao carregar para não esperar 1s pelo primeiro ciclo *//

        updateClock();