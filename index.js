const lineChart = document.getElementById("lineGraphPlot").getContext("2d");

  new Chart(lineChart, {
    type: "line",
    data: {
      labels: ["JAN","FEB","MAR","APR","MAY","JUNE"],
      datasets: [{
        label: "Sales",
        data: [12, 19, 8, 15, 22, 30],
        borderColor: "blue",
        backgroundColor: "rgba(0,0,255,0.2)",
        borderWidth: 2,
        tension: 0.3,
        fill: true   
      }]
    },
    options: {
      responsive: true,
      animation: {
        duration: 2000,
        easing: "easeInOutQuart"
      }
    }
  });


const NormalChart = document.getElementById("chart").getContext("2d");

  new Chart(NormalChart, {
    type: "bar",
    data: {
      labels: ["","","","","",""],
      datasets: [{
        label: "Overview",
        data: [12, 19, 8, 15, 22, 30],
        borderColor: "blue",
        backgroundColor: "rgba(156, 156, 179, 1)",
        borderWidth: 0,
        tension: 0.3,
        fill: true  , 
         barThickness: 20,   
      }]
    },
    options: {
      responsive: true,
      animation: {
        duration: 2000,
        easing: "easeInOutQuart"
      }
    }
  });


const piechart = document.getElementById("satisfactionChart")

 new Chart(piechart, {
      type: 'pie',
      data: {
        labels: ['Sales', 'Income', 'Inverst',"others"],
        datasets: [{
          label: 'Votes',
          data: [35,50,25,20],
          backgroundColor: [
            'rgba(255, 99, 132, 0.7)',
            'rgba(54, 162, 235, 0.7)',
            'rgba(255, 206, 86, 0.7)',
            'rgba(214, 0, 178, 0.7)'
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: false,
      }
    });


const handburger = document.getElementById("handbur")
const slide = document.querySelector("aside")

handburger.addEventListener("click",()=>{
    slide.classList.toggle("active")
})