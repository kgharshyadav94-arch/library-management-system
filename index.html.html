<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Library Management System</title>
  <style>
    :root {
      color-scheme: light;
      font-family: Inter, "Segoe UI", Arial, sans-serif;
      color: #17233b;
      background: #f3f6fb;
      font-synthesis: none;
    }

    * { box-sizing: border-box; }

    body { margin: 0; min-width: 320px; }

    button, input, select { font: inherit; }

    .topbar {
      padding: 26px max(24px, calc((100% - 1180px) / 2));
      color: #fff;
      background: #173b72;
    }

    .topbar h1 { margin: 0; font-size: clamp(1.45rem, 3vw, 2rem); }
    .topbar p { margin: 7px 0 0; color: #d3e2fa; }

    main { width: min(1180px, calc(100% - 40px)); margin: 28px auto 56px; }

    .stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 14px;
      margin-bottom: 20px;
    }

    .stat, .panel {
      border: 1px solid #e1e7f0;
      border-radius: 12px;
      background: #fff;
      box-shadow: 0 3px 12px rgb(22 46 79 / 4%);
    }

    .stat { padding: 16px 18px; }
    .stat span { display: block; color: #64748b; font-size: .88rem; }
    .stat strong { display: block; margin-top: 5px; font-size: 1.65rem; }

    .panel { padding: 22px; margin-bottom: 20px; }
    .panel h2 { margin: 0 0 18px; font-size: 1.2rem; }

    .book-form {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
    }

    .field { display: flex; flex-direction: column; gap: 6px; }
    .field label { color: #394861; font-size: .9rem; font-weight: 600; }
    .field input, .toolbar input, .toolbar select {
      width: 100%;
      min-height: 42px;
      padding: 9px 11px;
      border: 1px solid #cbd5e1;
      border-radius: 7px;
      color: #17233b;
      background: #fff;
    }

    input:focus, select:focus, button:focus-visible {
      outline: 3px solid rgb(59 130 246 / 28%);
      outline-offset: 1px;
      border-color: #3478d4;
    }

    .form-actions, .toolbar, .toolbar-group, .actions {
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .form-actions { grid-column: 1 / -1; margin-top: 2px; }

    button {
      min-height: 38px;
      padding: 8px 13px;
      border: 1px solid transparent;
      border-radius: 7px;
      cursor: pointer;
      font-weight: 600;
    }

    button:disabled { cursor: not-allowed; opacity: .6; }
    .primary { color: #fff; background: #1d5eae; }
    .primary:hover { background: #174e94; }
    .secondary { color: #26364f; border-color: #cbd5e1; background: #fff; }
    .secondary:hover { background: #f4f7fb; }
    .danger { color: #a12626; border-color: #f0caca; background: #fff; }
    .danger:hover { background: #fff4f4; }
    .small { min-height: 32px; padding: 5px 9px; font-size: .84rem; }

    .toolbar {
      justify-content: space-between;
      flex-wrap: wrap;
      margin-bottom: 14px;
    }

    .toolbar-group { flex: 1 1 260px; }
    .toolbar input { max-width: 360px; }
    .toolbar select { width: auto; min-width: 145px; }
    .book-count { color: #64748b; font-size: .9rem; }

    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; text-align: left; }
    th, td { padding: 13px 12px; border-bottom: 1px solid #e8edf4; vertical-align: middle; }
    th { color: #526179; background: #f8fafc; font-size: .8rem; letter-spacing: .035em; text-transform: uppercase; }
    td { font-size: .91rem; }
    td .muted { display: block; margin-top: 4px; color: #718096; font-size: .83rem; }
    .actions { flex-wrap: wrap; }
    .badge { display: inline-block; padding: 4px 9px; border-radius: 999px; font-size: .8rem; font-weight: 700; }
    .available { color: #17613c; background: #e7f6ed; }
    .borrowed { color: #8a5310; background: #fff3da; }
    .overdue { color: #a12626; background: #ffebeb; }
    .empty { padding: 34px 16px; color: #64748b; text-align: center; }
    .notice { margin: 0 0 15px; color: #1d5eae; font-size: .92rem; }
    .notice.error { color: #a12626; }
    .overdue-notice {
      margin: 0 0 14px;
      padding: 12px 14px;
      border: 1px solid #f0caca;
      border-radius: 8px;
      color: #8c2525;
      background: #fff4f4;
    }
    .overdue-notice[hidden] { display: none; }
    .visually-hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 2;
      display: grid;
      place-items: center;
      padding: 20px;
      background: rgb(15 23 42 / 52%);
    }

    .modal-backdrop[hidden] { display: none; }
    .modal {
      width: min(440px, 100%);
      padding: 22px;
      border-radius: 12px;
      background: #fff;
      box-shadow: 0 16px 48px rgb(0 0 0 / 22%);
    }

    .modal h2 { margin: 0 0 8px; }
    .modal p { margin: 0 0 18px; color: #64748b; }
    .modal .field { margin-bottom: 14px; }
    .modal-actions { display: flex; justify-content: flex-end; gap: 9px; margin-top: 18px; }

    @media (max-width: 760px) {
      .book-form { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .table-wrap { margin: 0 -12px; }
      table { min-width: 860px; }
    }

    @media (max-width: 520px) {
      main { width: min(100% - 24px, 1180px); margin-top: 16px; }
      .topbar { padding: 22px 16px; }
      .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
      .stat { padding: 12px; }
      .stat strong { font-size: 1.35rem; }
      .panel { padding: 16px; }
      .book-form { grid-template-columns: 1fr; }
      .form-actions { grid-column: auto; }
      .toolbar, .toolbar-group { align-items: stretch; flex-direction: column; }
      .toolbar input, .toolbar select { max-width: none; width: 100%; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <h1>Library Management System</h1>
    <p>Manage your book collection and borrowing in one place.</p>
  </header>

  <main>
    <section class="stats" aria-label="Inventory summary">
      <div class="stat"><span>Total books</span><strong id="total-count">0</strong></div>
      <div class="stat"><span>Available</span><strong id="available-count">0</strong></div>
      <div class="stat"><span>Borrowed</span><strong id="borrowed-count">0</strong></div>
      <div class="stat"><span>Overdue</span><strong id="overdue-count">0</strong></div>
    </section>

    <section class="panel" aria-labelledby="form-heading">
      <h2 id="form-heading">Add a book</h2>
      <form class="book-form" id="book-form">
        <div class="field">
          <label for="title">Title</label>
          <input id="title" name="title" required maxlength="160">
        </div>
        <div class="field">
          <label for="author">Author</label>
          <input id="author" name="author" required maxlength="120">
        </div>
        <div class="field">
          <label for="isbn">ISBN</label>
          <input id="isbn" name="isbn" required maxlength="32" autocomplete="off">
        </div>
        <div class="field">
          <label for="genre">Genre</label>
          <input id="genre" name="genre" required maxlength="80">
        </div>
        <div class="field">
          <label for="year">Publication year</label>
          <input id="year" name="year" type="number" min="0" max="9999" step="1" required>
        </div>
        <div class="form-actions">
          <button class="primary" id="save-book" type="submit">Add book</button>
          <button class="secondary" id="cancel-edit" type="button" hidden>Cancel edit</button>
        </div>
      </form>
    </section>

    <section class="panel" aria-labelledby="inventory-heading">
      <h2 id="inventory-heading">Book inventory</h2>
      <p class="overdue-notice" id="overdue-notice" role="alert" hidden></p>
      <p class="notice" id="notice" role="status" aria-live="polite"></p>
      <div class="toolbar">
        <div class="toolbar-group">
          <label for="search" class="visually-hidden">Search books</label>
          <input id="search" type="search" placeholder="Search title, author, ISBN or genre">
          <label for="availability-filter" class="visually-hidden">Filter by availability</label>
          <select id="availability-filter">
            <option value="all">All books</option>
            <option value="available">Available</option>
            <option value="borrowed">Borrowed</option>
          </select>
        </div>
        <span class="book-count" id="book-count">0 books</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Book</th>
              <th scope="col">ISBN</th>
              <th scope="col">Genre</th>
              <th scope="col">Year</th>
              <th scope="col">Availability</th>
              <th scope="col">Borrowing</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody id="book-list"></tbody>
        </table>
        <div class="empty" id="empty-state">No books found. Add a book to get started.</div>
      </div>
    </section>
  </main>

  <div class="modal-backdrop" id="borrow-modal" hidden>
    <section class="modal" role="dialog" aria-modal="true" aria-labelledby="borrow-heading">
      <h2 id="borrow-heading">Borrow a book</h2>
      <p id="borrow-book-title"></p>
      <form id="borrow-form">
        <div class="field">
          <label for="borrower">Borrower name</label>
          <input id="borrower" name="borrower" required maxlength="120" autocomplete="name">
        </div>
        <div class="field">
          <label for="due-date">Due date</label>
          <input id="due-date" name="dueDate" type="date" required>
        </div>
        <div class="modal-actions">
          <button class="secondary" id="cancel-borrow" type="button">Cancel</button>
          <button class="primary" type="submit">Confirm borrow</button>
        </div>
      </form>
    </section>
  </div>

  <script>
    const STORAGE_KEY = "library-books";
    const bookForm = document.getElementById("book-form");
    const borrowForm = document.getElementById("borrow-form");
    const bookList = document.getElementById("book-list");
    const notice = document.getElementById("notice");
    const borrowModal = document.getElementById("borrow-modal");
    const searchInput = document.getElementById("search");
    const availabilityFilter = document.getElementById("availability-filter");
    let books = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    let editingId = null;
    let borrowingId = null;

    function saveBooks() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    }

    function showNotice(message, isError) {
      notice.textContent = message;
      notice.classList.toggle("error", Boolean(isError));
    }

    function isOverdue(book) {
      return Boolean(book.borrowing && book.borrowing.dueDate < localDateString(new Date()));
    }

    function addCell(row, content, className) {
      const cell = document.createElement("td");
      if (content instanceof Node) {
        cell.append(content);
      } else {
        cell.textContent = content;
      }
      if (className) cell.className = className;
      row.append(cell);
      return cell;
    }

    function addButton(parent, label, className, handler) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = className;
      button.textContent = label;
      button.addEventListener("click", handler);
      parent.append(button);
    }

    function renderBooks() {
      const query = searchInput.value.trim().toLocaleLowerCase();
      const filter = availabilityFilter.value;
      const matchingBooks = books.filter(function (book) {
        const status = book.borrowing ? "borrowed" : "available";
        const searchable = [book.title, book.author, book.isbn, book.genre].join(" ").toLocaleLowerCase();
        return (filter === "all" || filter === status) && searchable.includes(query);
      });

      bookList.replaceChildren();
      matchingBooks.forEach(function (book) {
        const row = document.createElement("tr");
        const titleCell = document.createElement("td");
        titleCell.textContent = book.title;
        const author = document.createElement("span");
        author.className = "muted";
        author.textContent = "by " + book.author;
        titleCell.append(author);
        row.append(titleCell);

        addCell(row, book.isbn);
        addCell(row, book.genre);
        addCell(row, String(book.year));

        const isBorrowed = Boolean(book.borrowing);
        const overdue = isOverdue(book);
        const status = document.createElement("span");
        status.className = "badge " + (overdue ? "overdue" : isBorrowed ? "borrowed" : "available");
        status.textContent = overdue ? "Overdue" : isBorrowed ? "Borrowed" : "Available";
        addCell(row, status);

        const borrowing = isBorrowed
          ? book.borrowing.borrower + " - due " + book.borrowing.dueDate + (overdue ? " (overdue)" : "")
          : "—";
        addCell(row, borrowing);

        const actions = document.createElement("div");
        actions.className = "actions";
        addCell(row, actions);
        addButton(actions, "Edit", "secondary small", function () { editBook(book.id); });
        if (isBorrowed) {
          addButton(actions, "Return", "secondary small", function () { returnBook(book.id); });
        } else {
          addButton(actions, "Borrow", "primary small", function () { openBorrowModal(book.id); });
        }
        addButton(actions, "Delete", "danger small", function () { deleteBook(book.id); });
        bookList.append(row);
      });

      document.getElementById("total-count").textContent = String(books.length);
      document.getElementById("available-count").textContent = String(books.filter(function (book) { return !book.borrowing; }).length);
      document.getElementById("borrowed-count").textContent = String(books.filter(function (book) { return Boolean(book.borrowing); }).length);
      const overdueBooks = books.filter(isOverdue);
      document.getElementById("overdue-count").textContent = String(overdueBooks.length);
      const overdueNotice = document.getElementById("overdue-notice");
      overdueNotice.hidden = overdueBooks.length === 0;
      overdueNotice.textContent = overdueBooks.length
        ? overdueBooks.length + (overdueBooks.length === 1 ? " book is" : " books are") +
          " overdue: " + overdueBooks.map(function (book) { return book.title; }).join(", ") + ". Please follow up or record the return."
        : "";
      document.getElementById("book-count").textContent = matchingBooks.length + (matchingBooks.length === 1 ? " book" : " books");
      document.getElementById("empty-state").hidden = matchingBooks.length > 0;
    }

    function resetBookForm() {
      bookForm.reset();
      editingId = null;
      document.getElementById("form-heading").textContent = "Add a book";
      document.getElementById("save-book").textContent = "Add book";
      document.getElementById("cancel-edit").hidden = true;
    }

    function editBook(id) {
      const book = books.find(function (item) { return item.id === id; });
      if (!book) return;
      editingId = id;
      bookForm.elements.title.value = book.title;
      bookForm.elements.author.value = book.author;
      bookForm.elements.isbn.value = book.isbn;
      bookForm.elements.genre.value = book.genre;
      bookForm.elements.year.value = book.year;
      document.getElementById("form-heading").textContent = "Update book";
      document.getElementById("save-book").textContent = "Save changes";
      document.getElementById("cancel-edit").hidden = false;
      bookForm.elements.title.focus();
    }

    function newId() {
      return window.crypto && typeof window.crypto.randomUUID === "function"
        ? window.crypto.randomUUID()
        : String(Date.now()) + "-" + Math.random().toString(36).slice(2);
    }

    bookForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const formData = new FormData(bookForm);
      const isbn = String(formData.get("isbn")).trim();
      const duplicate = books.some(function (book) {
        return book.isbn.toLocaleLowerCase() === isbn.toLocaleLowerCase() && book.id !== editingId;
      });
      if (duplicate) {
        showNotice("A book with this ISBN is already in the inventory.", true);
        bookForm.elements.isbn.focus();
        return;
      }

      const details = {
        title: String(formData.get("title")).trim(),
        author: String(formData.get("author")).trim(),
        isbn: isbn,
        genre: String(formData.get("genre")).trim(),
        year: Number(formData.get("year"))
      };

      if (editingId) {
        const book = books.find(function (item) { return item.id === editingId; });
        if (!book) return;
        Object.assign(book, details);
        showNotice("Book details updated.", false);
      } else {
        books.push(Object.assign({ id: newId(), borrowing: null }, details));
        showNotice("Book added to the inventory.", false);
      }
      saveBooks();
      resetBookForm();
      renderBooks();
    });

    function deleteBook(id) {
      const book = books.find(function (item) { return item.id === id; });
      if (!book || !window.confirm('Delete "' + book.title + '" from the inventory?')) return;
      books = books.filter(function (item) { return item.id !== id; });
      if (editingId === id) resetBookForm();
      saveBooks();
      renderBooks();
      showNotice("Book deleted.", false);
    }

    function localDateString(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return year + "-" + month + "-" + day;
    }

    function openBorrowModal(id) {
      const book = books.find(function (item) { return item.id === id; });
      if (!book || book.borrowing) return;
      borrowingId = id;
      document.getElementById("borrow-book-title").textContent = book.title + " by " + book.author;
      const today = new Date();
      const defaultDueDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 14);
      document.getElementById("due-date").min = localDateString(today);
      document.getElementById("due-date").value = localDateString(defaultDueDate);
      borrowForm.reset();
      document.getElementById("due-date").value = localDateString(defaultDueDate);
      borrowModal.hidden = false;
      document.getElementById("borrower").focus();
    }

    function closeBorrowModal() {
      borrowModal.hidden = true;
      borrowingId = null;
      borrowForm.reset();
    }

    borrowForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const book = books.find(function (item) { return item.id === borrowingId; });
      if (!book || book.borrowing) {
        closeBorrowModal();
        return;
      }
      const formData = new FormData(borrowForm);
      book.borrowing = {
        borrower: String(formData.get("borrower")).trim(),
        dueDate: String(formData.get("dueDate"))
      };
      saveBooks();
      closeBorrowModal();
      renderBooks();
      showNotice("Book marked as borrowed.", false);
    });

    function returnBook(id) {
      const book = books.find(function (item) { return item.id === id; });
      if (!book || !book.borrowing) return;
      book.borrowing = null;
      saveBooks();
      renderBooks();
      showNotice("Book returned and marked as available.", false);
    }

    document.getElementById("cancel-edit").addEventListener("click", resetBookForm);
    document.getElementById("cancel-borrow").addEventListener("click", closeBorrowModal);
    borrowModal.addEventListener("click", function (event) {
      if (event.target === borrowModal) closeBorrowModal();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !borrowModal.hidden) closeBorrowModal();
    });
    searchInput.addEventListener("input", renderBooks);
    availabilityFilter.addEventListener("change", renderBooks);
    renderBooks();
    function scheduleOverdueRefresh() {
      const tomorrow = new Date();
      tomorrow.setHours(24, 0, 0, 0);
      window.setTimeout(function () {
        renderBooks();
        scheduleOverdueRefresh();
      }, tomorrow.getTime() - Date.now());
    }
    scheduleOverdueRefresh();
  </script>
</body>
</html>
