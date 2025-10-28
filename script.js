(function() {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function() {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })
  cw1.addEventListener("click", function () {
   
    answer.innerHTML = "<p><em>Loading...</em></p>";

   
    setTimeout(() => {
      fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(posts => {
          console.log(posts);

        
          let html = "<ul>";
          posts.forEach(post => {
            html += `<li><strong>${post.title}</strong><br>${post.body}</li>`;
          });
          html += "</ul>";

         
          answer.innerHTML = html;
        })
        .catch(error => {
          console.error("Błąd pobierania danych:", error);
          answer.innerHTML = "<p style='color:red;'>Nie udało się pobrać danych.</p>";
        });
    }, 1000); 
  });





  cw2.addEventListener("click", function() {
    //TODO
  })

  cw3.addEventListener("click", function() {
    //TODO
  })
  cw2.addEventListener("click", function () {
    // Pobierz wybraną wartość z listy
    const selectedId = document.getElementById("postSelect").value;

    // Pokaż komunikat o ładowaniu
    answer.innerHTML = "<p><em>Loading...</em></p>";

    // Pobierz pojedynczy post
    fetch(`https://jsonplaceholder.typicode.com/posts/${selectedId}`)
      .then(response => response.json())
      .then(post => {
        console.log(post);

        // Tworzymy HTML z danymi posta
        const html = `
          <h3>${post.title}</h3>
          <p>${post.body}</p>
          <p><strong>ID:</strong> ${post.id}</p>
        `;

        // Wstawiamy do elementu "answer"
        answer.innerHTML = html;
      })
      .catch(error => {
        console.error("Błąd:", error);
        answer.innerHTML = "<p style='color:red;'>Nie udało się pobrać posta.</p>";
      });
  });

})();
