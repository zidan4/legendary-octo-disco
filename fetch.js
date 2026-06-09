const users = fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => response.json())
  .then(data => {
    data.forEach(user => {
      console.log(user.email);
    });
  })
  .catch(error => {
    console.error('Error fetching users:', error);
  });

  