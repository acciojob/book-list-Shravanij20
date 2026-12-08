const submitBtn = document.getElementById('submit');
const bookList = document.getElementById('book-list');

submitBtn.onclick = function(event) {
  event.preventDefault();

  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const isbn = document.getElementById('isbn').value;

  if (title === '' || author === '' || isbn === '') {
    return;
  }

  const row = bookList.insertRow();

  row.insertCell(0).innerText = title;
  row.insertCell(1).innerText = author;
  row.insertCell(2).innerText = isbn;
  row.insertCell(3).innerHTML = '<button class="delete">X</button>';

  const deleteBtn = row.querySelector('.delete');

  deleteBtn.onclick = function() {
    row.remove();
  };

  document.getElementById('title').value = '';
  document.getElementById('author').value = '';
  document.getElementById('isbn').value = '';
};
